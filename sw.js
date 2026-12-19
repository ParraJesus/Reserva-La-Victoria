/* Service worker: hace que el mapa abra sin internet.
   - El sitio, los datos, las fotos, Leaflet y las tipografías se guardan solos la primera
     vez que alguien abre el mapa con conexión.
   - Los videos (unos 16 MB) los guarda la página, no la instalación, para no frenarla
     (ver assets/mapa.js, función guardarTodo): solos al abrir el sitio si VIDEOS_AUTOMATICOS = true,
     o con el botón «Descargar todo» del menú.
   - Del fondo del mapa (satélite, relieve…) solo queda lo que el visitante ya miró.
     No se descargan teselas por adelantado: los servicios de mapas no lo permiten.
   Cuando cambies archivos del sitio, sube el número de VERSION para que los celulares
   descarguen la versión nueva. */
var VERSION = "v3";
var NUCLEO = "lv-nucleo-" + VERSION;
var MEDIOS = "lv-medios";       // fotos y videos (se conserva entre versiones)
var TESELAS = "lv-teselas";     // fondo del mapa ya visto
var MAX_TESELAS = 600;

self.window = self;
importScripts("data/puntos.js");

var LOCALES = [
  "./", "index.html", "imprimir.html", "manifest.webmanifest", "data/puntos.js",
  "assets/estilo.css", "assets/marca.css", "assets/mapa.js", "assets/icono.svg",
  "assets/logo-blanco.png", "assets/logo-color.png", "assets/isotipo-blanco.png",
  "assets/icono-192.png", "assets/icono-512.png", "assets/qr.png"
];
var EXTERNOS = [
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
  "https://unpkg.com/qrcode-generator@1.4.4/qrcode.js"
];
var HOJAS_FUENTES = [
  "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cormorant+Garamond:ital,wght@0,700;1,600&family=Open+Sans:wght@400;500;600;700&display=swap",
  "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cormorant+Garamond:wght@700&family=Open+Sans:wght@400;500;600;700&display=swap",
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,500,1,0&icon_names=arrow_back,arrow_forward,arrow_outward,check_circle,close,cloud_off,cottage,delete,directions_walk,download,info,landscape,menu,my_location,near_me,photo_camera,pool,recycling,satellite_alt,signpost,smoke_free,terrain,tire_repair,videocam,warning,water_drop&display=block",
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,500,1,0&icon_names=arrow_back,arrow_forward,arrow_outward,close,cottage,directions_walk,info,landscape,menu,my_location,near_me,photo_camera,pool,satellite_alt,signpost,terrain,warning,water_drop&display=block"
];

function medios() {
  var todos = [];
  (self.PUNTOS || []).forEach(function (p) {
    (p.fotos || []).forEach(function (f) { todos.push(typeof f === "string" ? f : f.src); });
  });
  return todos;
}
var esVideo = function (u) { return /\.(mp4|webm)(\?|$)/i.test(u); };

// Guarda una hoja de Google Fonts y los archivos de letra que nombra.
function guardarFuentes(cache) {
  return Promise.all(HOJAS_FUENTES.map(function (url) {
    return fetch(url, { mode: "cors" }).then(function (r) {
      if (!r.ok) return;
      return r.clone().text().then(function (css) {
        var archivos = (css.match(/url\((https:[^)]+)\)/g) || []).map(function (u) { return u.slice(4, -1); });
        return Promise.all([cache.put(url, r)].concat(archivos.map(function (a) {
          return fetch(a, { mode: "cors" }).then(function (x) { if (x.ok) return cache.put(a, x); });
        })));
      });
    }).catch(function () {});
  }));
}

self.addEventListener("install", function (e) {
  e.waitUntil(Promise.all([
    caches.open(NUCLEO).then(function (c) {
      return c.addAll(LOCALES).then(function () {
        return Promise.all(EXTERNOS.map(function (u) {
          return fetch(u, { mode: "cors" }).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
        }));
      }).then(function () { return guardarFuentes(c); });
    }),
    // Fotos: una por una, sin hacer fallar la instalación si alguna no carga.
    caches.open(MEDIOS).then(function (c) {
      return Promise.all(medios().filter(function (u) { return !esVideo(u); }).map(function (u) {
        return c.match(u).then(function (ya) { return ya || c.add(u).catch(function () {}); });
      }));
    })
  ]).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("lv-nucleo-") === 0 && k !== NUCLEO; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function esTesela(url) {
  return /arcgisonline\.com|opentopomap\.org|basemaps\.cartocdn\.com/.test(url.hostname);
}

// Recorta un video guardado para responder a pedidos por partes (Safari los usa siempre).
function rango(req, resp) {
  var m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
  if (!m) return resp;
  return resp.blob().then(function (b) {
    var ini = m[1] ? +m[1] : 0, fin = m[2] ? +m[2] : b.size - 1;
    return new Response(b.slice(ini, fin + 1), {
      status: 206,
      headers: { "Content-Type": resp.headers.get("Content-Type") || "video/mp4", "Content-Range": "bytes " + ini + "-" + fin + "/" + b.size, "Content-Length": String(fin - ini + 1), "Accept-Ranges": "bytes" }
    });
  });
}

function recortar(cache) {
  return cache.keys().then(function (ks) {
    var sobran = ks.length - MAX_TESELAS;
    return Promise.all(ks.slice(0, Math.max(0, sobran)).map(function (k) { return cache.delete(k); }));
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  // Fondo del mapa: lo guardado primero; si hay red, se actualiza.
  if (esTesela(url)) {
    e.respondWith(caches.open(TESELAS).then(function (c) {
      return c.match(req).then(function (ya) {
        var red = fetch(req).then(function (r) {
          if (r.ok || r.type === "opaque") c.put(req, r.clone()).then(function () { return recortar(c); });
          return r;
        });
        if (ya) { red.catch(function () {}); return ya; }
        return red;
      });
    }));
    return;
  }

  // Fotos y videos del sitio.
  if (url.origin === location.origin && /\/(fotos|videos)\//.test(url.pathname)) {
    var clave = url.pathname.slice(url.pathname.indexOf(/\/videos\//.test(url.pathname) ? "videos/" : "fotos/"));
    e.respondWith(caches.open(MEDIOS).then(function (c) {
      return c.match(clave).then(function (ya) {
        if (ya) return esVideo(clave) ? rango(req, ya) : ya;
        return fetch(req).then(function (r) {
          if (r.ok && r.status === 200 && !esVideo(clave)) c.put(clave, r.clone());
          return r;
        });
      });
    }));
    return;
  }

  // Páginas, estilos, datos, Leaflet y tipografías: lo guardado primero y se actualiza en segundo plano.
  e.respondWith(caches.open(NUCLEO).then(function (c) {
    var clave = req.mode === "navigate" ? new URL(url.pathname, location.origin).href : req;
    return c.match(clave, { ignoreSearch: req.mode === "navigate" }).then(function (ya) {
      var red = fetch(req).then(function (r) {
        if (r.ok && (url.origin === location.origin || /unpkg\.com|fonts\.(googleapis|gstatic)\.com/.test(url.hostname))) c.put(clave, r.clone());
        return r;
      });
      if (ya) { red.catch(function () {}); return ya; }
      return red.catch(function () {
        return req.mode === "navigate" ? c.match("index.html") : Response.error();
      });
    });
  }));
});
