/* Mapa de la Reserva Natural La Victoria — lógica compartida por index.html e imprimir.html */
(function () {
  "use strict";

  var COLORES = { cascada: "#3B7CDE", pozo: "#3B7CDE", lugar: "#068855", acceso: "#5a6b62", cercano: "#4f5a54" };
  var ICONOS = { cascada: "water_drop", pozo: "pool", lugar: "cottage", acceso: "signpost", cercano: "near_me" };
  var TIPOS = { cascada: "Cascada", pozo: "Agua", lugar: "Reserva", acceso: "Sendero", cercano: "Cerca de la reserva" };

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

  function ico(nombre, clase) { return '<span class="ico' + (clase ? " " + clase : "") + '" aria-hidden="true">' + nombre + "</span>"; }

  function icono(p, n) {
    var c = COLORES[p.tipo] || "#1d3a2c";
    return L.divIcon({
      className: "",
      html: '<div class="marcador ' + (CLASE_FORMA[p.tipo] || "") + '" style="--c:' + c + '">' + ico(ICONOS[p.tipo] || "location_on") + "<b>" + n + "</b></div>",
      iconSize: [44, 44], iconAnchor: [22, 22]
    });
  }

  function texto(el, t) { el.textContent = t; return el; }

  // Fotos y videos. Un video (.mp4 / .webm) se muestra como un GIF:
  // sin sonido, en bucle, sin controles y sin poder adelantarlo ni atrasarlo.
  function fuente(f) { return typeof f === "string" ? f : f.src; }
  function esVideo(src) { return /\.(mp4|webm)$/i.test(src); }
  function videoGif(src) {
    var v = document.createElement("video");
    v.src = src; v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true;
    v.playsInline = true; v.controls = false; v.preload = "metadata";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("autoplay", ""); v.setAttribute("loop", "");
    v.setAttribute("disablepictureinpicture", ""); v.setAttribute("disableremoteplayback", "");
    v.setAttribute("controlslist", "nodownload nofullscreen noplaybackrate noremoteplayback");
    v.setAttribute("aria-hidden", "true"); v.tabIndex = -1;
    v.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.autoplay = false; v.removeAttribute("autoplay"); }
    else { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    return v;
  }

  function cuadro(p, i) {
    var d = document.createElement("div");
    d.className = "cuadro";
    if (p.fotos && p.fotos.length) {
      var foto = p.fotos.map(fuente).filter(function (x) { return !esVideo(x); })[0];
      if (foto) { var im = document.createElement("img"); im.src = foto; im.alt = ""; d.appendChild(im); }
      else d.appendChild(videoGif(fuente(p.fotos[0])));
    }
    var t = document.createElement("div"); t.className = "cuadro-tipo"; t.style.color = COLORES[p.tipo];
    t.innerHTML = ico(ICONOS[p.tipo]);
    t.appendChild(document.createTextNode(" " + (i + 1) + " · " + (TIPOS[p.tipo] || ""))); d.appendChild(t);
    d.appendChild(texto(document.createElement("strong"), p.nombre));
    if (p.alt) d.appendChild(texto(document.createElement("span"), p.alt.toLocaleString("es-CO") + " m s. n. m."));
    var desc = (p.descripcion || "").split(". ")[0].replace(/\.$/, "") + ".";
    d.appendChild(texto(document.createElement("p"), desc));
    d.appendChild(texto(document.createElement("em"), "Toca para ver más"));
    return d;
  }

  // Estilo de las líneas según el fondo (sobre satélite necesitan más contraste)
  var ESTILO_LINEAS = {
    claro: { quebradaBorde: ["#ffffff", 7, 0.8], quebrada: ["#4aa3c9", 3.5, 0.95], senderoBorde: ["#ffffff", 6, 0.9], sendero: ["#b0502d", 2.8, 1] },
    satelite: { quebradaBorde: ["#04202c", 6, 0.55], quebrada: ["#8fe0ff", 3.2, 1], senderoBorde: ["#101010", 6, 0.55], sendero: ["#FFBE59", 3, 1] }
  };

  function crearMapa(id, opciones) {
    opciones = opciones || {};
    var capaInicial = opciones.capa || "satelite";
    var mapa = L.map(id, {
      zoomControl: !opciones.impresion, attributionControl: true, maxZoom: 20, zoomSnap: 0.25, keyboard: true,
      scrollWheelZoom: !opciones.impresion, dragging: !opciones.impresion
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
    var actual = capas[capaInicial].addTo(mapa);

    var lineas = [];
    function linea(coords, clave) { var l = L.polyline(coords, { interactive: false, lineCap: "round" }).addTo(mapa); lineas.push([l, clave]); return l; }
    if (window.QUEBRADA) { linea(window.QUEBRADA, "quebradaBorde"); linea(window.QUEBRADA, "quebrada"); }
    (window.SENDEROS || []).forEach(function (s) {
      linea(s.coords, "senderoBorde");
      var l = linea(s.coords, "sendero"); l.options.punteado = true;
    });
    function estilar(nombre) {
      var e = ESTILO_LINEAS[nombre === "satelite" ? "satelite" : "claro"];
      lineas.forEach(function (x) {
        var v = e[x[1]];
        x[0].setStyle({ color: v[0], weight: v[1], opacity: v[2], dashArray: x[0].options.punteado ? "1 7" : null });
      });
    }
    estilar(capaInicial);

    var marcadores = {};
    window.PUNTOS.forEach(function (p, i) {
      var m = L.marker([p.lat, p.lng], { icon: icono(p, i + 1), title: "", alt: "", keyboard: true, riseOnHover: true, zIndexOffset: p.destacar ? 500 : 0 }).addTo(mapa);
      var el = m.getElement();
      if (el) {
        el.setAttribute("role", "button");
        el.setAttribute("tabindex", "0");
        el.setAttribute("aria-label", (i + 1) + ", " + p.nombre + ", " + (TIPOS[p.tipo] || "") + ". Pulsa Enter para ver más.");
      }
      if (opciones.rotulos) {
        if (!p.sinRotulo) {
          var d = p.rotulo || "top";
          var off = { top: [0, -22], bottom: [0, 22], left: [-22, 0], right: [22, 0] }[d];
          m.bindTooltip(p.nombre, { direction: d, offset: off, className: "rotulo", permanent: true });
        }
      } else {
        m.bindTooltip(function () { return cuadro(p, i); }, { direction: "top", offset: [0, -24], className: "rotulo rotulo-grande", opacity: 1 });
        if (el) {
          el.addEventListener("focus", function () { m.openTooltip(); });
          el.addEventListener("blur", function () { m.closeTooltip(); });
        }
      }
      if (opciones.alClic) m.on("click", function () { opciones.alClic(p, i, el); });
      marcadores[p.id] = m;
    });

    var dentro = window.PUNTOS.filter(function (p) { return p.tipo !== "cercano" && !p.lejano; });
    var limites = L.latLngBounds(dentro.map(function (p) { return [p.lat, p.lng]; }));
    // En celular se deja libre la franja derecha de los botones de zoom y ubicación.
    var ajuste = opciones.relleno ? { padding: opciones.relleno } :
      window.innerWidth < 760 ? { paddingTopLeft: [40, 140], paddingBottomRight: [84, 110] } : { padding: [60, 60] };
    ajuste.maxZoom = 18.5;
    mapa.fitBounds(limites, ajuste);
    L.control.scale({ imperial: false, position: "bottomleft" }).addTo(mapa);

    // Marcadores muy juntos (p. ej. Adán y Eva y El Paraíso): con poco zoom se montan.
    // Se apartan unos píxeles solo en pantalla, sin cambiar sus coordenadas reales;
    // al acercar el mapa el desplazamiento baja hasta desaparecer.
    var SEPARACION = 46; // px entre centros
    function moverTooltip(m) {
      var t = m.getTooltip && m.getTooltip(), te = t && t.getElement && t.getElement();
      if (te) te.style.translate = m._desvio ? m._desvio[0] + "px " + m._desvio[1] + "px" : "";
    }
    function separar() {
      var ms = Object.keys(marcadores).map(function (k) { return marcadores[k]; })
        .filter(function (m) { return mapa.hasLayer(m); });
      var pos = ms.map(function (m) { return mapa.latLngToLayerPoint(m.getLatLng()); });
      var d = ms.map(function () { return [0, 0]; });
      for (var a = 0; a < ms.length; a++) {
        for (var b = a + 1; b < ms.length; b++) {
          var dx = pos[b].x - pos[a].x, dy = pos[b].y - pos[a].y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist >= SEPARACION) continue;
          if (dist < 0.5) { dx = 1; dy = 0; dist = 1; }
          var e = (SEPARACION - dist) / 2;
          d[a][0] -= dx / dist * e; d[a][1] -= dy / dist * e;
          d[b][0] += dx / dist * e; d[b][1] += dy / dist * e;
        }
      }
      ms.forEach(function (m, i) {
        var x = Math.round(d[i][0]), y = Math.round(d[i][1]), el = m.getElement();
        m._desvio = x || y ? [x, y] : null;
        if (el) el.style.translate = m._desvio ? x + "px " + y + "px" : "";
        moverTooltip(m);
      });
    }
    Object.keys(marcadores).forEach(function (k) {
      var m = marcadores[k];
      m.on("tooltipopen add", function () { moverTooltip(m); });
    });
    mapa.on("zoomend viewreset layeradd layerremove", separar);
    separar();

    return {
      mapa: mapa, marcadores: marcadores, limites: limites,
      cambiarCapa: function (nombre) { mapa.removeLayer(actual); actual = capas[nombre].addTo(mapa); estilar(nombre); }
    };
  }

  window.LaVictoria = { crearMapa: crearMapa, COLORES: COLORES, TIPOS: TIPOS, ICONOS: ICONOS, FORMAS: CLASE_FORMA };

  // Sin internet: registra el service worker (sw.js), solo en https o en el computador local.
  if ("serviceWorker" in navigator && (location.protocol === "https:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  // ---------- Interfaz de la página principal ----------
  if (!document.getElementById("ficha")) return;

  var $ = function (id) { return document.getElementById(id); };
  var ficha = $("ficha"), menu = $("menu"), btnMenu = $("abrirMenu");
  var anterior = null, actualIdx = -1;
  var movil = function () { return window.matchMedia("(max-width: 759px)").matches; };
  var suave = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function abrirMenu() { menu.classList.add("abierto"); btnMenu.setAttribute("aria-expanded", "true"); $("cerrarMenu").focus(); }
  function cerrarMenu(devolver) { menu.classList.remove("abierto"); btnMenu.setAttribute("aria-expanded", "false"); if (devolver) btnMenu.focus(); }

  function marcarActivo(id) {
    Object.keys(app.marcadores).forEach(function (k) {
      var e = app.marcadores[k].getElement();
      if (e) e.classList.toggle("activo", k === id);
    });
    document.querySelectorAll("#listaPuntos button").forEach(function (b) {
      b.classList.toggle("activo", b.dataset.id === id);
      if (b.dataset.id === id) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
  }

  function cerrarFicha(devolverFoco) {
    ficha.classList.remove("entra");
    ficha.hidden = true; actualIdx = -1; marcarActivo(null);
    ficha.parentNode.classList.remove("con-ficha");
    history.replaceState(null, "", location.pathname);
    if (devolverFoco && anterior && document.body.contains(anterior)) anterior.focus();
  }

  function mostrar(p, i, origen) {
    anterior = origen || document.activeElement; actualIdx = i;
    if (movil()) cerrarMenu(false);
    $("pista").hidden = true;
    var tipo = $("fichaTipo");
    tipo.innerHTML = ico(ICONOS[p.tipo]) + "<span></span>";
    tipo.lastChild.textContent = " " + (i + 1) + " · " + (TIPOS[p.tipo] || "");
    tipo.style.color = COLORES[p.tipo];
    $("fichaNombre").textContent = p.nombre;
    $("fichaMeta").textContent = [p.subtitulo, p.alt ? p.alt.toLocaleString("es-CO") + " m s. n. m." : ""].filter(Boolean).join(" · ");
    $("fichaTexto").textContent = p.descripcion || "";
    $("fichaVerificar").hidden = !p.verificar;
    $("fichaRuta").href = "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + p.lat + "," + p.lng;

    var g = $("galeria");
    g.innerHTML = "";
    var autores = [];
    if (p.fotos && p.fotos.length) {
      p.fotos.forEach(function (f, k) {
        var src = fuente(f);
        var autor = (typeof f === "string" ? "" : f.autor) || window.CREDITO_FOTOS || "";
        if (autor && autores.indexOf(autor) < 0) autores.push(autor);
        if (esVideo(src)) {
          var caja = document.createElement("div");
          caja.className = "foto video";
          caja.setAttribute("role", "img");
          caja.setAttribute("aria-label", "Video corto en bucle de " + p.nombre);
          caja.appendChild(videoGif(src));
          g.appendChild(caja);
          return;
        }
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
      $("fichaCredito").textContent = autores.length ? (p.fotos.length > 1 ? "Fotos: " : "Foto: ") + autores.join(", ") : "";
    } else {
      g.className = "galeria vacia";
      g.innerHTML = '<div>' + ico("photo_camera") + '<span>Foto próximamente</span></div>';
      $("fichaCredito").textContent = "";
    }
    ficha.hidden = false;
    ficha.parentNode.classList.add("con-ficha");
    ficha.classList.remove("entra"); void ficha.offsetWidth; ficha.classList.add("entra");
    ficha.scrollTop = 0;
    ficha.focus({ preventScroll: true });
    marcarActivo(p.id);

    var zoom = Math.max(app.mapa.getZoom(), 18.5);
    var destino = L.latLng(p.lat, p.lng);
    var px = app.mapa.project(destino, zoom).add(movil() ? [0, window.innerHeight * 0.22] : [200, 0]);
    app.mapa.flyTo(app.mapa.unproject(px, zoom), zoom, { animate: !suave, duration: 0.8 });
    history.replaceState(null, "", "#" + p.id);
  }

  function vecino(paso) {
    var n = window.PUNTOS.length, k = actualIdx;
    for (var t = 0; t < n; t++) {
      k = (k + paso + n) % n;
      if (filtroOk(window.PUNTOS[k])) { mostrar(window.PUNTOS[k], k, anterior); return; }
    }
  }

  function verFoto(src, alt, origen) {
    var v = document.createElement("div");
    v.className = "visor"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", "Foto ampliada de " + alt);
    v.innerHTML = '<img alt=""><button type="button" aria-label="Cerrar foto ampliada">' + ico("close") + "</button>";
    v.querySelector("img").src = src; v.querySelector("img").alt = alt;
    function cerrar() { v.remove(); document.removeEventListener("keydown", tecla, true); if (origen) origen.focus(); }
    function tecla(e) { if (e.key === "Escape") { e.stopPropagation(); cerrar(); } }
    v.addEventListener("click", cerrar);
    document.addEventListener("keydown", tecla, true);
    document.body.appendChild(v);
    v.querySelector("button").focus();
  }

  var app = crearMapa("mapa", { alClic: mostrar, capa: "satelite" });

  // Entrada suave: empieza un poco más lejos y se acerca
  if (!suave) {
    var z0 = app.mapa.getZoom(), c0 = app.mapa.getCenter();
    app.mapa.setZoom(z0 - 1.5, { animate: false });
    setTimeout(function () { app.mapa.flyTo(c0, z0, { duration: 1.8 }); }, 500);
  }

  // Lista de lugares
  var ol = $("listaPuntos");
  window.PUNTOS.forEach(function (p, i) {
    var li = document.createElement("li");
    li.style.setProperty("--d", (i * 45) + "ms");
    var b = document.createElement("button");
    b.type = "button"; b.dataset.id = p.id;
    b.innerHTML = '<span class="burbuja ' + (CLASE_FORMA[p.tipo] || "") + '" style="--c:' + COLORES[p.tipo] + '">' + ico(ICONOS[p.tipo]) + '</span><span class="txt"><strong></strong><small></small></span><span class="n" aria-hidden="true">' + (i + 1) + "</span>";
    b.querySelector("strong").textContent = p.nombre;
    b.querySelector("small").textContent = (TIPOS[p.tipo] || "") + (p.subtitulo && p.subtitulo !== TIPOS[p.tipo] ? " · " + p.subtitulo : "");
    b.addEventListener("click", function () { mostrar(p, i, b); });
    li.appendChild(b); ol.appendChild(li);
  });

  // Filtros
  var filtro = "todos";
  var GRUPOS = { cascadas: ["cascada", "pozo"], hacienda: ["lugar", "acceso"], cerca: ["cercano"] };
  function filtroOk(p) { return filtro === "todos" || GRUPOS[filtro].indexOf(p.tipo) >= 0; }
  document.querySelectorAll(".filtros button").forEach(function (b) {
    var g = GRUPOS[b.dataset.filtro];
    if (g && !window.PUNTOS.some(function (p) { return g.indexOf(p.tipo) >= 0; })) b.hidden = true;
    b.addEventListener("click", function () {
      filtro = b.dataset.filtro;
      document.querySelectorAll(".filtros button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      window.PUNTOS.forEach(function (p, i) {
        var ok = filtroOk(p), m = app.marcadores[p.id];
        if (ok && !app.mapa.hasLayer(m)) m.addTo(app.mapa);
        if (!ok && app.mapa.hasLayer(m)) app.mapa.removeLayer(m);
        ol.children[i].hidden = !ok;
      });
      if (actualIdx >= 0 && !filtroOk(window.PUNTOS[actualIdx])) cerrarFicha(false);
      $("estadoFiltro").textContent = "Mostrando " + window.PUNTOS.filter(filtroOk).length + " lugares.";
    });
  });

  // Leyenda
  var ley = $("leyenda");
  [["cascada", "Cascada o poza"], ["lugar", "Casa o cabaña"], ["acceso", "Entrada o cruce de senderos"], ["cercano", "Cerca, fuera de la reserva"]].filter(function (x) { return window.PUNTOS.some(function (p) { return p.tipo === x[0]; }); }).forEach(function (x) {
    var li = document.createElement("li");
    li.innerHTML = '<span class="burbuja chica ' + CLASE_FORMA[x[0]] + '" style="--c:' + COLORES[x[0]] + '">' + ico(ICONOS[x[0]]) + '</span><span></span>';
    li.children[1].textContent = x[1]; ley.appendChild(li);
  });
  [["linea-agua", "Quebrada La Judía"], ["linea-sendero", "Sendero"]].forEach(function (x) {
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
    a.innerHTML = '<span></span><span class="sr"> (se abre en una pestaña nueva)</span>' + ico("arrow_outward");
    a.firstChild.textContent = e.nombre;
    li.appendChild(a); en.appendChild(li);
  });

  btnMenu.addEventListener("click", abrirMenu);
  $("cerrarMenu").addEventListener("click", function () { cerrarMenu(true); });
  $("cerrarFicha").addEventListener("click", function () { cerrarFicha(true); });
  $("anterior").addEventListener("click", function () { vecino(-1); });
  $("siguiente").addEventListener("click", function () { vecino(1); });
  app.mapa.on("click", function () { if (!ficha.hidden) cerrarFicha(false); if (movil()) cerrarMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || document.querySelector(".visor")) return;
    if (!ficha.hidden) cerrarFicha(true);
    else if (menu.classList.contains("abierto")) cerrarMenu(true);
  });

  // Fondos
  document.querySelectorAll(".capas button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".capas button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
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
      L.circle(e.latlng, { radius: e.accuracy, color: "#2f7df6", weight: 1, fillOpacity: 0.12, interactive: false }),
      L.circleMarker(e.latlng, { radius: 8, color: "#fff", weight: 3, fillColor: "#2f7df6", fillOpacity: 1, interactive: false })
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

  // ---------- Usar sin internet ----------
  var estadoOff = $("estadoOffline");
  function avisoOff(t) { estadoOff.textContent = t; }

  // Aviso de «Sin conexión» sobre el mapa.
  function red() {
    var sin = !navigator.onLine;
    $("sinRed").hidden = !sin;
    $("pista").hidden = sin;
  }
  window.addEventListener("online", red);
  window.addEventListener("offline", red);
  red();

  // Archivo GPX con los senderos, la quebrada y los lugares, armado en el celular.
  function xml(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function armarGpx() {
    var g = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<gpx version="1.1" creator="Mapa Reserva Natural La Victoria" xmlns="http://www.topografix.com/GPX/1/1">',
      "<metadata><name>Reserva Natural La Victoria</name><desc>Senderos y cascadas de la reserva. Floridablanca, Santander.</desc></metadata>"];
    window.PUNTOS.forEach(function (p, i) {
      g.push('<wpt lat="' + p.lat + '" lon="' + p.lng + '">' + (p.alt ? "<ele>" + p.alt + "</ele>" : "") +
        "<name>" + xml((i + 1) + ". " + p.nombre) + "</name><desc>" + xml(p.descripcion || "") + "</desc><type>" + xml(TIPOS[p.tipo] || "") + "</type></wpt>");
    });
    function traza(nombre, coords) {
      g.push("<trk><name>" + xml(nombre) + "</name><trkseg>" + coords.map(function (c) { return '<trkpt lat="' + c[0] + '" lon="' + c[1] + '"/>'; }).join("") + "</trkseg></trk>");
    }
    (window.SENDEROS || []).forEach(function (s) { traza("Sendero: " + s.nombre, s.coords); });
    if (window.QUEBRADA) traza("Quebrada La Judía", window.QUEBRADA);
    g.push("</gpx>");
    return g.join("\n");
  }
  $("bajarGpx").addEventListener("click", function () {
    var url = URL.createObjectURL(new Blob([armarGpx()], { type: "application/gpx+xml" }));
    var a = document.createElement("a");
    a.href = url; a.download = "reserva-la-victoria.gpx";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    avisoOff("Listo: se descargó reserva-la-victoria.gpx. Ábrelo con Organic Maps, OsmAnd o Wikiloc.");
  });

  // Fotos y videos para usar sin internet. Las fotos las guarda sw.js al instalarse; los videos
  // (unos 16 MB) se guardan en segundo plano apenas el sitio abre con conexión. El botón sirve
  // para ver el progreso o reintentar. Si no hay espacio o algo falla, el sitio sigue igual.
  // true: los videos también se descargan solos al abrir el sitio (wifi o datos). false: solo con el botón.
  var VIDEOS_AUTOMATICOS = true;
  var MEDIOS = [];
  window.PUNTOS.forEach(function (p) { (p.fotos || []).map(fuente).forEach(function (f) { if (MEDIOS.indexOf(f) < 0) MEDIOS.push(f); }); });
  var btnBajar = $("guardarVideos"), bajando = false;
  function listo() {
    btnBajar.disabled = true;
    btnBajar.innerHTML = ico("check_circle") + "<span>Todo guardado para usar sin internet</span>";
  }
  function guardarTodo(conAviso) {
    if (bajando || !("caches" in window)) return;
    if (!navigator.onLine) { if (conAviso) avisoOff("Necesitas conexión para descargar."); return; }
    bajando = true; btnBajar.disabled = true;
    caches.open("lv-medios").then(function (c) {
      var hechos = 0, fallos = 0;
      return MEDIOS.reduce(function (cadena, v) {
        return cadena.then(function () {
          return c.match(v).then(function (ya) {
            return ya || fetch(v).then(function (r) { if (!r.ok || r.status !== 200) throw 0; return c.put(v, r); });
          }).catch(function () { fallos++; }).then(function () {
            hechos++;
            if (conAviso) avisoOff("Descargando fotos y videos: " + hechos + " de " + MEDIOS.length + "…");
          });
        });
      }, Promise.resolve()).then(function () {
        bajando = false;
        if (fallos) { btnBajar.disabled = false; if (conAviso) avisoOff("Faltaron " + fallos + " archivos. Revisa la conexión y vuelve a tocar el botón."); }
        else { listo(); if (conAviso) avisoOff("Listo: el mapa, las fotos y los videos quedaron guardados en este celular."); }
      });
    }).catch(function () { bajando = false; btnBajar.disabled = false; if (conAviso) avisoOff("Este navegador no permitió guardar los archivos."); });
  }
  if ("caches" in window && "serviceWorker" in navigator && MEDIOS.length) {
    btnBajar.hidden = false;
    caches.open("lv-medios").then(function (c) {
      return Promise.all(MEDIOS.map(function (v) { return c.match(v); }));
    }).then(function (r) {
      if (r.every(Boolean)) listo();
      else if (VIDEOS_AUTOMATICOS) navigator.serviceWorker.ready.then(function () { setTimeout(function () { guardarTodo(false); }, 3000); });
    }).catch(function () {});
  }
  btnBajar.addEventListener("click", function () { guardarTodo(true); });

  var h = location.hash.slice(1);
  window.PUNTOS.forEach(function (p, i) { if (p.id === h) setTimeout(function () { mostrar(p, i, null); }, 600); });
})();
