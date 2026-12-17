/*
  PUNTOS DE INTERÉS — Reserva Natural La Victoria (Hacienda La Judía)
  Floridablanca, Santander, Colombia

  Este es el único archivo que hay que editar para cambiar el contenido del mapa.

  - lat / lng: coordenadas en grados decimales (puedes copiarlas de Google Maps:
    clic derecho sobre el punto > copiar coordenadas).
  - fotos: rutas a imágenes dentro de la carpeta /fotos. Ejemplo:
      fotos: ["fotos/salto-del-mono-1.jpg", "fotos/salto-del-mono-2.jpg"]
    Si la lista está vacía, el mapa muestra "Foto próximamente".
    Si una foto es de otra persona, ponla así para darle crédito:
      fotos: [{ src: "fotos/gallo-1.jpg", autor: "Nombre de quien la tomó" }]
    Las fotos sin autor se acreditan a window.CREDITO_FOTOS (más abajo).
  - sinRotulo: true oculta la etiqueta en la hoja impresa (el número igual aparece).
  - verificar: true marca los datos que conviene confirmar en sitio.
    Cuando lo confirmes, cámbialo a false (o bórralo).
  - lejano: true deja el punto fuera del encuadre inicial del mapa (para que no se aleje el zoom).

  Fuentes de las coordenadas: rutas públicas de Wikiloc
  ("Reserva Natural La Victoria", dab1927, 2022, y "Barrio El Carmen – Reserva
  Natural La Victoria – Hacienda La Judía – Glorieta Tona K16", 2025).
  Ambas coinciden en la posición de la entrada y de las cascadas.
*/

/* Clave gratuita de CARTO (restringida a parrajesus.github.io). Bórrala para usar el fondo de Esri. */
window.CARTO_KEY = "cb1_5ric_1_d72b3328f36d9cbf2c5880b3";

/* Autor que se muestra en las fotos que no indican otro.
   Uso autorizado por la Reserva Natural La Victoria. */
window.CREDITO_FOTOS = "Reserva Natural La Victoria";

/* Enlaces de la hacienda. Deja url: "" para ocultar uno.
   Agrega aquí el TikTok cuando tengas la dirección. */
window.ENLACES = [
  { nombre: "Instagram", url: "https://www.instagram.com/reservanaturallavictoria" },
  { nombre: "Facebook", url: "https://www.facebook.com/ReservaNaturalLaVictoria/" },
  { nombre: "TikTok", url: "" },
  { nombre: "Voluntariado en Worldpackers", url: "https://www.worldpackers.com/locations/reserva-natural-la-victoria" },
  { nombre: "Ruta en Wikiloc", url: "https://es.wikiloc.com/rutas-senderismo/reserva-natural-la-victoria-91970228" }
];

window.PUNTOS = [
  {
    id: "casa", rotulo: "right",
    nombre: "Hacienda principal",
    subtitulo: "Casa y punto de encuentro",
    tipo: "lugar",
    lat: 7.086547, lng: -73.063392,
    descripcion:
      "Casa principal de la hacienda y punto de partida. Aquí se pide permiso y se recibe a los visitantes antes de caminar hacia la entrada de la reserva y las cascadas, al este.",
    fotos: [],
    verificar: false
  },
  {
    id: "entrada", sinRotulo: true, rotulo: "bottom",
    nombre: "Entrada a la reserva",
    subtitulo: "Inicio del sendero",
    tipo: "acceso",
    lat: 7.08354, lng: -73.052676, alt: 1565,
    descripcion:
      "Acceso a la zona de cascadas de la reserva. Desde aquí el sendero desciende entre bosque hacia la quebrada La Judía. Pide permiso en la hacienda antes de entrar.",
    fotos: [],
    verificar: true
  },
  {
    id: "cruce", sinRotulo: true, rotulo: "left",
    nombre: "Cruce de senderos",
    subtitulo: "Bifurcación",
    tipo: "acceso",
    lat: 7.081161, lng: -73.051875, alt: 1432,
    descripcion:
      "El sendero se divide. A la derecha (oeste) se baja al Salto del Mono; a la izquierda (este) se llega a las cascadas Adán y Eva y El Paraíso.",
    fotos: [],
    verificar: false
  },
  {
    id: "mono", rotulo: "bottom",
    nombre: "Salto del Mono",
    subtitulo: "Cascada",
    tipo: "cascada",
    lat: 7.080386, lng: -73.052222, alt: 1400,
    descripcion:
      "La cascada más baja del recorrido, sobre la quebrada La Judía. Rocas resbaladizas: camina con calzado que agarre bien en el agua.",
    fotos: [],
    verificar: false
  },
  {
    id: "gallo", rotulo: "left",
    nombre: "Cascada El Gallo",
    subtitulo: "Cascada",
    tipo: "cascada",
    lat: 7.080241, lng: -73.054736,
    descripcion:
      "Cascada al oeste del Salto del Mono, sobre la misma quebrada, a unos 250 m. Aún falta confirmar en sitio cómo se llega y qué altura tiene.",
    fotos: [],
    verificar: true
  },
  {
    id: "adan-eva", rotulo: "top", destacar: true,
    nombre: "Adán y Eva",
    subtitulo: "Cascada doble",
    tipo: "cascada",
    lat: 7.08127, lng: -73.05104, alt: 1425,
    descripcion:
      "Dos caídas de agua que bajan una junto a la otra, de ahí su nombre. Es la cascada más conocida de la reserva.",
    fotos: [],
    verificar: false
  },
  {
    id: "pozo", sinRotulo: true, rotulo: "left",
    nombre: "El Pozo",
    subtitulo: "Piscina natural",
    tipo: "pozo",
    lat: 7.081212, lng: -73.051158, alt: 1440,
    descripcion:
      "Poza de agua fría junto a Adán y Eva. Verifica la profundidad antes de entrar y no saltes desde las rocas.",
    fotos: [],
    verificar: true
  },
  {
    id: "paraiso", sinRotulo: true, rotulo: "right",
    nombre: "El Paraíso",
    subtitulo: "Cascada",
    tipo: "cascada",
    lat: 7.081155, lng: -73.05096, alt: 1423,
    descripcion:
      "Cascada a muy pocos metros de Adán y Eva, rodeada de vegetación densa.",
    fotos: [],
    verificar: false
  },
  {
    id: "alta", rotulo: "right",
    nombre: "Cascada alta",
    subtitulo: "Nombre por confirmar",
    tipo: "cascada",
    lat: 7.081572, lng: -73.049165, alt: 1457,
    descripcion:
      "Cascada aguas arriba de la quebrada, unos 200 m al este de Adán y Eva. El acceso no está bien documentado: consulta en la casa antes de ir.",
    fotos: [],
    verificar: true
  },
  {
    id: "ensueno", lejano: true, rotulo: "right",
    nombre: "Cascada El Ensueño",
    subtitulo: "Cascada · al sur de la reserva",
    tipo: "cascada",
    lat: 7.024740, lng: -73.039389,
    descripcion:
      "Cascada en el extremo sur de la reserva, a unos 7 km de la hacienda principal. Para llegar hay que salir de la zona de las otras cascadas: consulta la ruta con la hacienda antes de ir.",
    fotos: [],
    verificar: true
  },
  {
    id: "judia", rotulo: "top",
    nombre: "Cascada La Judía",
    subtitulo: "Fuera de la reserva · 1,4 km",
    tipo: "cercano",
    lat: 7.091613, lng: -73.056047, alt: 1294,
    descripcion:
      "Cascada pública de unos 15 m sobre la vía alterna al Cerro del Santísimo. No forma parte de la reserva, pero queda cerca. El Balneario La Judía está a unos 100 m.",
    fotos: [],
    verificar: false
  }
];

/* Sendero dentro de la reserva (aproximado a partir de los waypoints de Wikiloc).
   Para trazarlo exacto, graba el recorrido con Wikiloc / Strava / OsmAnd,
   exporta el GPX y reemplaza estas coordenadas. */
window.SENDEROS = [
  { nombre: "Hacienda → entrada", aprox: true, coords: [
    [7.086547, -73.063392], [7.084465, -73.062726], [7.083967, -73.061173],
    [7.084783, -73.058995], [7.084832, -73.057878], [7.084758, -73.05714],
    [7.082681, -73.05434], [7.084184, -73.0538], [7.08354, -73.052676]
  ]},
  { nombre: "Entrada → cruce", aprox: true, coords: [
    [7.08354, -73.052676], [7.083476, -73.052135], [7.082545, -73.052124],
    [7.082, -73.052072], [7.081161, -73.051875]
  ]},
  { nombre: "Cruce → Salto del Mono", aprox: true, coords: [
    [7.081161, -73.051875], [7.080386, -73.052222]
  ]},
  { nombre: "Salto del Mono → El Gallo", aprox: true, coords: [
    [7.080386, -73.052222], [7.080241, -73.054736]
  ]},
  { nombre: "Cruce → Adán y Eva / El Paraíso", aprox: true, coords: [
    [7.081161, -73.051875], [7.081212, -73.051158], [7.081322, -73.051002], [7.081155, -73.05096]
  ]}
];

/* Quebrada La Judía (OpenStreetMap, © colaboradores de OSM, ODbL) */
window.QUEBRADA = [
  [7.08214,-73.04782],[7.08221,-73.04833],[7.08166,-73.04879],[7.0816,-73.04889],
  [7.08156,-73.04924],[7.08135,-73.04964],[7.08122,-73.04988],[7.08115,-73.05013],
  [7.08108,-73.05052],[7.08105,-73.05077],[7.08112,-73.05115],[7.08092,-73.05119],
  [7.0807,-73.05144],[7.08059,-73.05182],[7.08037,-73.05212],[7.08047,-73.05244],
  [7.08071,-73.05273],[7.08086,-73.05289],[7.08078,-73.05322],[7.08088,-73.05346],
  [7.08076,-73.05366],[7.08052,-73.05359],[7.08032,-73.05371],[7.08019,-73.05413],
  [7.08035,-73.05431],[7.0804,-73.05448],[7.08056,-73.05512],[7.08069,-73.05536],
  [7.08066,-73.05564],[7.08089,-73.0559],[7.08103,-73.0561],[7.08101,-73.05646],
  [7.08122,-73.05646],[7.08149,-73.05675],[7.08158,-73.05685],[7.08162,-73.05702],
  [7.08167,-73.05736],[7.08148,-73.0576],[7.08124,-73.05772],[7.08122,-73.05783],
  [7.08105,-73.05774],[7.08082,-73.05788],[7.08041,-73.05811],[7.08085,-73.05864],
  [7.0812,-73.05865],[7.08165,-73.05885],[7.08184,-73.05884],[7.0825,-73.05881]
];
