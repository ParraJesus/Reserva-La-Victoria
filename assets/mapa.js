/* Mapa de la Reserva Natural La Victoria — lógica compartida por index.html e imprimir.html */
(function () {
  "use strict";

  var COLORES = { cascada: "#2b7a9e", pozo: "#2b7a9e", lugar: "#2f3a33", acceso: "#7d8a80", cercano: "#9aa5a8" };
  var TIPOS = { cascada: "Cascada", pozo: "Agua", lugar: "Hacienda", acceso: "Sendero", cercano: "Cerca de la reserva" };

  function capasBase() {
    var esri = "https://server.arcgisonline.com/ArcGIS/rest/services/";
    // Opcional: si tienes una clave gratuita de CARTO (carto.com/basemaps/apikey),
    // escríbela en data/puntos.js como window.CARTO_KEY = "..." y se usará su fondo.
    var clave = window.CARTO_KEY;
    var fondoClaro, etiquetas;
    if (clave) {
      var carto = "https://basemaps.cartocdn.com/rastertiles/";
      var attrCarto = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · © <a href="https://carto.com/">CARTO</a>';
      fondoClaro = function () { return L.tileLayer(carto + "light_nolabels/{z}/{x}/{y}{r}.png?key=" + clave, { maxZoom: 20, attribution: attrCarto }); };
      etiquetas = function () { return L.tileLayer(carto + "light_only_labels/{z}/{x}/{y}{r}.png?key=" + clave, { maxZoom: 20, pane: "etiquetas" }); };
    } else {
      fondoClaro = function () {
        return L.tileLayer(esri + "Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 20, maxNativeZoom: 16, attribution: "Mapa base © Esri, HERE, Garmin, © OpenStreetMap"
        });
      };
      etiquetas = function () {
        return L.tileLayer(esri + "Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 20, maxNativeZoom: 16, pane: "etiquetas" });
      };
    }
    return {
      relieve: L.layerGroup([
        fondoClaro(),
        L.tileLayer(esri + "Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 20, maxNativeZoom: 16, opacity: 0.55, className: "sombra", attribution: "Relieve © Esri"
        }),
        etiquetas()
      ]),
      topo: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
        subdomains: "abc", maxZoom: 20, maxNativeZoom: 17,
        attribution: '© <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA) · © OpenStreetMap'
      }),
      satelite: L.layerGroup([
        L.tileLayer(esri + "World_Imagery/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 20, maxNativeZoom: 18, attribution: "Imágenes © Esri, Maxar, Earthstar Geographics"
        }),
        etiquetas()
      ])
    };
  }

  function icono(p, n) {
    var c = COLORES[p.tipo] || "#2f3a33";
    var clase = "marcador marcador-" + p.tipo;
    return L.divIcon({
      className: "",
      html: '<div class="' + clase + '" style="--c:' + c + '"><span>' + n + "</span></div>",
      iconSize: [30, 30], iconAnchor: [15, 15]
    });
  }

  function crearMapa(id, opciones) {
    opciones = opciones || {};
    var mapa = L.map(id, {
      zoomControl: !opciones.impresion,
      attributionControl: true,
      maxZoom: 20,
      zoomSnap: 0.25,
      scrollWheelZoom: !opciones.impresion,
      dragging: !opciones.impresion
    });
    mapa.attributionControl.setPrefix(false);
    mapa.createPane("etiquetas");
    mapa.getPane("etiquetas").style.zIndex = 450;
    mapa.getPane("etiquetas").style.pointerEvents = "none";
    if (mapa.zoomControl) mapa.zoomControl.setPosition("bottomright");

    var capas = capasBase();
    var actual = capas[opciones.capa || "relieve"].addTo(mapa);

    // Quebrada La Judía
    if (window.QUEBRADA) {
      L.polyline(window.QUEBRADA, { color: "#ffffff", weight: 7, opacity: 0.8, interactive: false }).addTo(mapa);
      L.polyline(window.QUEBRADA, { color: "#5fa8c8", weight: 3.5, opacity: 0.95, interactive: false }).addTo(mapa);
    }

    // Senderos
    (window.SENDEROS || []).forEach(function (s) {
      L.polyline(s.coords, { color: "#ffffff", weight: 6, opacity: 0.9, interactive: false }).addTo(mapa);
      L.polyline(s.coords, { color: "#b0502d", weight: 2.6, dashArray: "1 6", lineCap: "round", interactive: false }).addTo(mapa);
    });

    // Puntos
    var marcadores = {};
    window.PUNTOS.forEach(function (p, i) {
      var m = L.marker([p.lat, p.lng], { icon: icono(p, i + 1), title: p.nombre, riseOnHover: true, zIndexOffset: p.destacar ? 500 : 0 }).addTo(mapa);
      var d = (opciones.rotulos && p.rotulo) || "top";
      var off = { top: [0, -16], bottom: [0, 16], left: [-16, 0], right: [16, 0] }[d];
      m.bindTooltip(p.nombre, { direction: d, offset: off, className: "rotulo", permanent: !!opciones.rotulos });
      if (opciones.alClic) m.on("click", function () { opciones.alClic(p, i); });
      marcadores[p.id] = m;
    });

    // Encuadre: la reserva (sin los puntos cercanos)
    var dentro = window.PUNTOS.filter(function (p) { return p.tipo !== "cercano"; });
    var limites = L.latLngBounds(dentro.map(function (p) { return [p.lat, p.lng]; }));
    mapa.fitBounds(limites, { padding: opciones.relleno || [60, 60], maxZoom: 18.5 });
    L.control.scale({ imperial: false, position: "bottomleft" }).addTo(mapa);

    return {
      mapa: mapa,
      marcadores: marcadores,
      limites: limites,
      cambiarCapa: function (nombre) {
        mapa.removeLayer(actual);
        actual = capas[nombre].addTo(mapa);
      }
    };
  }

  window.LaVictoria = { crearMapa: crearMapa, COLORES: COLORES, TIPOS: TIPOS };

  // ---------- Interfaz de la página principal ----------
  if (!document.getElementById("ficha")) return;

  var $ = function (id) { return document.getElementById(id); };
  var ficha = $("ficha"), lista = $("lista");

  function abrir(panel) { panel.classList.add("abierta"); panel.setAttribute("aria-hidden", "false"); }
  function cerrar(panel) { panel.classList.remove("abierta"); panel.setAttribute("aria-hidden", "true"); }

  function mostrar(p, i) {
    cerrar(lista);
    $("fichaTipo").textContent = (i + 1) + " · " + (TIPOS[p.tipo] || "");
    $("fichaTipo").style.color = COLORES[p.tipo];
    $("fichaNombre").textContent = p.nombre;
    $("fichaMeta").textContent = [p.subtitulo, p.alt ? p.alt.toLocaleString("es-CO") + " m s. n. m." : ""].filter(Boolean).join(" · ");
    $("fichaTexto").textContent = p.descripcion || "";
    $("fichaRuta").href = "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + p.lat + "," + p.lng;

    var g = $("galeria");
    g.innerHTML = "";
    if (p.fotos && p.fotos.length) {
      p.fotos.forEach(function (src) {
        var img = document.createElement("img");
        img.src = src; img.alt = p.nombre; img.loading = "lazy";
        img.addEventListener("click", function () { verFoto(src, p.nombre); });
        g.appendChild(img);
      });
      g.className = "galeria" + (p.fotos.length > 1 ? " varias" : "");
    } else {
      g.className = "galeria vacia";
      g.innerHTML = '<div><svg viewBox="0 0 24 24" width="28" height="28"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span>Foto próximamente</span></div>';
    }
    abrir(ficha);
    var z = Math.max(app.mapa.getZoom(), 18.5);
    var destino = L.latLng(p.lat, p.lng);
    if (window.innerWidth >= 760) {
      // Desplaza el punto hacia la izquierda para que no quede bajo el panel
      var px = app.mapa.project(destino, z).add([200, 0]);
      destino = app.mapa.unproject(px, z);
    } else {
      var py = app.mapa.project(destino, z).add([0, window.innerHeight * 0.25]);
      destino = app.mapa.unproject(py, z);
    }
    app.mapa.flyTo(destino, z, { duration: 0.6 });
    history.replaceState(null, "", "#" + p.id);
  }

  function verFoto(src, alt) {
    var v = document.createElement("div");
    v.className = "visor";
    v.innerHTML = '<img alt=""><button aria-label="Cerrar">×</button>';
    v.querySelector("img").src = src;
    v.querySelector("img").alt = alt;
    v.addEventListener("click", function () { v.remove(); });
    document.body.appendChild(v);
  }

  var app = crearMapa("mapa", { alClic: mostrar });

  // Lista
  var ol = $("listaPuntos");
  window.PUNTOS.forEach(function (p, i) {
    var li = document.createElement("li");
    li.innerHTML = '<span class="num" style="--c:' + COLORES[p.tipo] + '">' + (i + 1) + "</span><div><strong></strong><small></small></div>";
    li.querySelector("strong").textContent = p.nombre;
    li.querySelector("small").textContent = p.subtitulo || "";
    li.addEventListener("click", function () { mostrar(p, i); });
    ol.appendChild(li);
  });

  $("abrirLista").addEventListener("click", function () { cerrar(ficha); abrir(lista); });
  $("cerrarLista").addEventListener("click", function () { cerrar(lista); });
  $("cerrarFicha").addEventListener("click", function () { cerrar(ficha); history.replaceState(null, "", location.pathname); });
  app.mapa.on("click", function () { cerrar(ficha); cerrar(lista); });

  // Capas
  document.querySelectorAll(".capas button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".capas button").forEach(function (x) { x.classList.remove("activa"); });
      b.classList.add("activa");
      app.cambiarCapa(b.dataset.capa);
      document.body.classList.toggle("modo-satelite", b.dataset.capa === "satelite");
    });
  });

  // Mi ubicación
  var yo = null;
  $("miUbicacion").addEventListener("click", function () {
    app.mapa.locate({ setView: true, maxZoom: 18, enableHighAccuracy: true });
  });
  app.mapa.on("locationfound", function (e) {
    if (yo) app.mapa.removeLayer(yo);
    yo = L.layerGroup([
      L.circle(e.latlng, { radius: e.accuracy, color: "#2b7a9e", weight: 1, fillOpacity: 0.08 }),
      L.circleMarker(e.latlng, { radius: 7, color: "#fff", weight: 3, fillColor: "#2b7a9e", fillOpacity: 1 })
    ]).addTo(app.mapa);
  });
  app.mapa.on("locationerror", function () {
    alert("No pudimos obtener tu ubicación. Revisa que el GPS y el permiso de ubicación estén activos.");
  });

  // Abrir un punto desde la URL (#salto-del-mono)
  var h = location.hash.slice(1);
  window.PUNTOS.forEach(function (p, i) { if (p.id === h) setTimeout(function () { mostrar(p, i); }, 400); });
})();
