/* Mapa de la Reserva Natural La Victoria — lógica compartida por index.html e imprimir.html */
(function () {
  "use strict";

  var COLORES = { cascada: "#1f6f93", pozo: "#1f6f93", lugar: "#2f3a33", acceso: "#5d6a62", cercano: "#4f5a54" };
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

  var CLASE_FORMA = { cascada: "f-circulo", pozo: "f-circulo", lugar: "f-cuadro", acceso: "f-hueco", cercano: "f-guion" };

  function icono(p, n) {
    var c = COLORES[p.tipo] || "#2f3a33";
    return L.divIcon({
      className: "",
      html: '<div class="marcador ' + (CLASE_FORMA[p.tipo] || "") + '" style="--c:' + c + '"><span>' + n + "</span></div>",
      iconSize: [34, 34], iconAnchor: [17, 17]
    });
  }

  function texto(el, t) { el.textContent = t; return el; }

  // Contenido del cuadro que aparece al pasar el cursor
  function cuadro(p, i) {
    var d = document.createElement("div");
    d.className = "cuadro";
    if (p.fotos && p.fotos.length) {
      var im = document.createElement("img"); im.src = p.fotos[0]; im.alt = ""; d.appendChild(im);
    }
    var t = document.createElement("div"); t.className = "cuadro-tipo"; t.style.color = COLORES[p.tipo];
    t.textContent = (i + 1) + " · " + (TIPOS[p.tipo] || ""); d.appendChild(t);
    d.appendChild(texto(document.createElement("strong"), p.nombre));
    if (p.alt) d.appendChild(texto(document.createElement("span"), p.alt.toLocaleString("es-CO") + " m s. n. m."));
    var desc = (p.descripcion || "").split(". ")[0].replace(/\.$/, "") + ".";
    d.appendChild(texto(document.createElement("p"), desc));
    d.appendChild(texto(document.createElement("em"), "Toca para ver más"));
    return d;
  }

  function crearMapa(id, opciones) {
    opciones = opciones || {};
    var mapa = L.map(id, {
      zoomControl: !opciones.impresion,
      attributionControl: true,
      maxZoom: 20,
      zoomSnap: 0.25,
      keyboard: true,
      scrollWheelZoom: !opciones.impresion,
      dragging: !opciones.impresion
    });
    mapa.attributionControl.setPrefix(false);
    mapa.createPane("etiquetas");
    mapa.getPane("etiquetas").style.zIndex = 450;
    mapa.getPane("etiquetas").style.pointerEvents = "none";
    if (mapa.zoomControl) {
      mapa.zoomControl.setPosition("bottomright");
      var z = mapa.zoomControl.getContainer();
      z.querySelector(".leaflet-control-zoom-in").setAttribute("aria-label", "Acercar el mapa");
      z.querySelector(".leaflet-control-zoom-out").setAttribute("aria-label", "Alejar el mapa");
    }

    var capas = capasBase();
    var actual = capas[opciones.capa || "relieve"].addTo(mapa);

    if (window.QUEBRADA) {
      L.polyline(window.QUEBRADA, { color: "#ffffff", weight: 7, opacity: 0.8, interactive: false }).addTo(mapa);
      L.polyline(window.QUEBRADA, { color: "#5fa8c8", weight: 3.5, opacity: 0.95, interactive: false }).addTo(mapa);
    }
    (window.SENDEROS || []).forEach(function (s) {
      L.polyline(s.coords, { color: "#ffffff", weight: 6, opacity: 0.9, interactive: false }).addTo(mapa);
      L.polyline(s.coords, { color: "#b0502d", weight: 2.6, dashArray: "1 6", lineCap: "round", interactive: false }).addTo(mapa);
    });

    var marcadores = {};
    window.PUNTOS.forEach(function (p, i) {
      var m = L.marker([p.lat, p.lng], {
        icon: icono(p, i + 1), title: "", alt: "", keyboard: true, riseOnHover: true, zIndexOffset: p.destacar ? 500 : 0
      }).addTo(mapa);
      var el = m.getElement();
      if (el) {
        el.setAttribute("role", "button");
        el.setAttribute("tabindex", "0");
        el.setAttribute("aria-label", (i + 1) + ", " + p.nombre + ", " + (TIPOS[p.tipo] || "") + ". Pulsa Enter para ver más.");
      }
      if (opciones.rotulos) {
        if (p.sinRotulo) { marcadores[p.id] = m; return; }
        var d = p.rotulo || "top";
        var off = { top: [0, -18], bottom: [0, 18], left: [-18, 0], right: [18, 0] }[d];
        m.bindTooltip(p.nombre, { direction: d, offset: off, className: "rotulo", permanent: true });
      } else {
        m.bindTooltip(function () { return cuadro(p, i); }, { direction: "top", offset: [0, -20], className: "rotulo rotulo-grande", opacity: 1 });
        if (el) {
          el.addEventListener("focus", function () { m.openTooltip(); });
          el.addEventListener("blur", function () { m.closeTooltip(); });
        }
      }
      if (opciones.alClic) m.on("click", function () { opciones.alClic(p, i, el); });
      marcadores[p.id] = m;
    });

    var dentro = window.PUNTOS.filter(function (p) { return p.tipo !== "cercano"; });
    var limites = L.latLngBounds(dentro.map(function (p) { return [p.lat, p.lng]; }));
    mapa.fitBounds(limites, { padding: opciones.relleno || [60, 60], maxZoom: 18.5 });
    L.control.scale({ imperial: false, position: "bottomleft" }).addTo(mapa);

    return {
      mapa: mapa, marcadores: marcadores, limites: limites,
      cambiarCapa: function (nombre) { mapa.removeLayer(actual); actual = capas[nombre].addTo(mapa); }
    };
  }

  window.LaVictoria = { crearMapa: crearMapa, COLORES: COLORES, TIPOS: TIPOS };

  // ---------- Interfaz de la página principal ----------
  if (!document.getElementById("ficha")) return;

  var $ = function (id) { return document.getElementById(id); };
  var ficha = $("ficha"), menu = $("menu"), btnMenu = $("abrirMenu");
  var anterior = null; // elemento que tenía el foco antes de abrir la ficha
  var movil = function () { return window.matchMedia("(max-width: 759px)").matches; };
  var suave = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function abrirMenu() { menu.classList.add("abierto"); btnMenu.setAttribute("aria-expanded", "true"); $("cerrarMenu").focus(); }
  function cerrarMenu(devolver) { menu.classList.remove("abierto"); btnMenu.setAttribute("aria-expanded", "false"); if (devolver) btnMenu.focus(); }

  function cerrarFicha(devolverFoco) {
    ficha.hidden = true;
    history.replaceState(null, "", location.pathname);
    if (devolverFoco && anterior && document.body.contains(anterior)) anterior.focus();
  }

  function mostrar(p, i, origen) {
    anterior = origen || document.activeElement;
    if (movil()) cerrarMenu(false);
    $("pista").hidden = true;
    var tipo = $("fichaTipo");
    tipo.textContent = (i + 1) + " · " + (TIPOS[p.tipo] || "");
    tipo.style.color = COLORES[p.tipo];
    $("fichaNombre").textContent = p.nombre;
    $("fichaMeta").textContent = [p.subtitulo, p.alt ? p.alt.toLocaleString("es-CO") + " m s. n. m." : ""].filter(Boolean).join(" · ");
    $("fichaTexto").textContent = p.descripcion || "";
    $("fichaVerificar").hidden = !p.verificar;
    $("fichaRuta").href = "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + p.lat + "," + p.lng;

    var g = $("galeria");
    g.innerHTML = "";
    if (p.fotos && p.fotos.length) {
      p.fotos.forEach(function (src, k) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "foto";
        b.setAttribute("aria-label", "Ampliar foto " + (k + 1) + " de " + p.nombre);
        var img = document.createElement("img");
        img.src = src; img.alt = p.nombre; img.loading = "lazy";
        b.appendChild(img);
        b.addEventListener("click", function () { verFoto(src, p.nombre, b); });
        g.appendChild(b);
      });
      g.className = "galeria" + (p.fotos.length > 1 ? " varias" : "");
    } else {
      g.className = "galeria vacia";
      g.innerHTML = '<div><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span>Foto próximamente</span></div>';
    }
    ficha.hidden = false;
    ficha.focus({ preventScroll: true });

    var zoom = Math.max(app.mapa.getZoom(), 18.5);
    var destino = L.latLng(p.lat, p.lng);
    var px = app.mapa.project(destino, zoom).add(movil() ? [0, window.innerHeight * 0.22] : [190, 0]);
    app.mapa.flyTo(app.mapa.unproject(px, zoom), zoom, { animate: !suave, duration: 0.6 });
    history.replaceState(null, "", "#" + p.id);
  }

  function verFoto(src, alt, origen) {
    var v = document.createElement("div");
    v.className = "visor"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", "Foto ampliada de " + alt);
    v.innerHTML = '<img alt=""><button type="button" aria-label="Cerrar foto ampliada">×</button>';
    v.querySelector("img").src = src; v.querySelector("img").alt = alt;
    function cerrar() { v.remove(); document.removeEventListener("keydown", tecla, true); if (origen) origen.focus(); }
    function tecla(e) { if (e.key === "Escape") { e.stopPropagation(); cerrar(); } }
    v.addEventListener("click", cerrar);
    document.addEventListener("keydown", tecla, true);
    document.body.appendChild(v);
    v.querySelector("button").focus();
  }

  var app = crearMapa("mapa", { alClic: mostrar });

  // Lista de lugares (botones: se pueden usar con teclado y lector de pantalla)
  var ol = $("listaPuntos");
  window.PUNTOS.forEach(function (p, i) {
    var li = document.createElement("li");
    var b = document.createElement("button");
    b.type = "button";
    b.innerHTML = '<span class="num ' + (CLASE_FORMA[p.tipo] || "") + '" style="--c:' + COLORES[p.tipo] + '" aria-hidden="true">' + (i + 1) + '</span><span class="txt"><strong></strong><small></small></span>';
    b.querySelector("strong").textContent = p.nombre;
    b.querySelector("small").textContent = (TIPOS[p.tipo] || "") + (p.subtitulo && p.subtitulo !== TIPOS[p.tipo] ? " · " + p.subtitulo : "");
    b.addEventListener("click", function () { mostrar(p, i, b); });
    li.appendChild(b); ol.appendChild(li);
  });

  // Leyenda
  var ley = $("leyenda");
  [["cascada", "Cascada o poza"], ["lugar", "Casa o cabaña"], ["acceso", "Entrada o cruce de senderos"], ["cercano", "Cercano, fuera de la reserva"]].forEach(function (x) {
    var li = document.createElement("li");
    li.innerHTML = '<span class="num ' + CLASE_FORMA[x[0]] + '" style="--c:' + COLORES[x[0]] + '" aria-hidden="true"></span><span></span>';
    li.children[1].textContent = x[1]; ley.appendChild(li);
  });
  [["linea-agua", "Quebrada La Judía"], ["linea-sendero", "Sendero (aproximado)"]].forEach(function (x) {
    var li = document.createElement("li");
    li.innerHTML = '<span class="trazo ' + x[0] + '" aria-hidden="true"></span><span></span>';
    li.children[1].textContent = x[1]; ley.appendChild(li);
  });

  // Enlaces
  var en = $("enlaces");
  (window.ENLACES || []).filter(function (e) { return e.url; }).forEach(function (e) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = e.url; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<span></span><span class="sr"> (se abre en una pestaña nueva)</span><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>';
    a.firstChild.textContent = e.nombre;
    li.appendChild(a); en.appendChild(li);
  });

  btnMenu.addEventListener("click", abrirMenu);
  $("cerrarMenu").addEventListener("click", function () { cerrarMenu(true); });
  $("cerrarFicha").addEventListener("click", function () { cerrarFicha(true); });
  app.mapa.on("click", function () { if (!ficha.hidden) cerrarFicha(false); if (movil()) cerrarMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || document.querySelector(".visor")) return;
    if (!ficha.hidden) cerrarFicha(true);
    else if (menu.classList.contains("abierto")) cerrarMenu(true);
  });

  // Capas
  document.querySelectorAll(".capas button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".capas button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      app.cambiarCapa(b.dataset.capa);
    });
  });

  // Mi ubicación
  var yo = null, estado = $("estado");
  function aviso(t) { estado.textContent = t; estado.classList.toggle("visible", !!t); clearTimeout(aviso.t); if (t) aviso.t = setTimeout(function () { estado.classList.remove("visible"); }, 9000); }
  $("miUbicacion").addEventListener("click", function () {
    aviso("Buscando tu ubicación…");
    app.mapa.locate({ setView: false, enableHighAccuracy: true, timeout: 15000 });
  });
  app.mapa.on("locationfound", function (e) {
    if (yo) app.mapa.removeLayer(yo);
    yo = L.layerGroup([
      L.circle(e.latlng, { radius: e.accuracy, color: "#1f6f93", weight: 1, fillOpacity: 0.08, interactive: false }),
      L.circleMarker(e.latlng, { radius: 8, color: "#fff", weight: 3, fillColor: "#1f6f93", fillOpacity: 1, interactive: false })
    ]).addTo(app.mapa);
    var cerca = null, dmin = Infinity;
    window.PUNTOS.forEach(function (p) { var d = e.latlng.distanceTo([p.lat, p.lng]); if (d < dmin) { dmin = d; cerca = p; } });
    var lejos = dmin > 3000;
    app.mapa.fitBounds(lejos ? L.latLngBounds(app.limites.getSouthWest(), app.limites.getNorthEast()).extend(e.latlng) : L.latLngBounds([e.latlng, [cerca.lat, cerca.lng]]), { padding: [80, 80], maxZoom: 18 });
    aviso(lejos
      ? "Estás a " + (dmin / 1000).toFixed(1).replace(".", ",") + " km de la reserva."
      : "Estás a " + Math.round(dmin) + " m de “" + cerca.nombre + "”. Precisión de tu GPS: ±" + Math.round(e.accuracy) + " m.");
  });
  app.mapa.on("locationerror", function () {
    aviso("No pudimos obtener tu ubicación. Activa el GPS y da permiso de ubicación al navegador.");
  });

  var h = location.hash.slice(1);
  window.PUNTOS.forEach(function (p, i) { if (p.id === h) setTimeout(function () { mostrar(p, i, null); }, 400); });
})();
