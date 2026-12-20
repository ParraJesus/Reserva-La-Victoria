/*
  PUNTOS DE INTERÉS — Reserva Natural La Victoria (vereda La Judía)
  Floridablanca, Santander, Colombia

  Este es el único archivo que hay que editar para cambiar el contenido del mapa.

  - lat / lng: coordenadas en grados decimales (puedes copiarlas de Google Maps:
    clic derecho sobre el punto > copiar coordenadas).
  - fotos: rutas a imágenes dentro de la carpeta /fotos. Ejemplo:
      fotos: ["fotos/salto-del-mono-1.jpg", "fotos/salto-del-mono-2.jpg"]
    Los videos (.mp4) también van en esta lista: se muestran como un GIF,
    sin sonido, en bucle y sin controles.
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

/* Enlaces de la reserva. Deja url: "" para ocultar uno.
*/
window.ENLACES = [
  { nombre: "Página web de la reserva", url: "https://reservalavictoria.wixsite.com/reservalavictoria/app-landing-page" },
  { nombre: "Instagram", url: "https://www.instagram.com/reservanaturallavictoria" },
  { nombre: "Facebook", url: "https://www.facebook.com/ReservaNaturalLaVictoria/" },
  { nombre: "TikTok", url: "https://www.tiktok.com/@reservanaturallavictoria" },
  { nombre: "Voluntariado en Worldpackers", url: "https://www.worldpackers.com/locations/reserva-natural-la-victoria" },
  { nombre: "Ruta en Wikiloc", url: "https://es.wikiloc.com/rutas-senderismo/reserva-natural-la-victoria-91970228" }
];

window.PUNTOS = [
  {
    id: "entrada", rotulo: "right",
    nombre: "Entrada a la reserva",
    subtitulo: "Portón de acceso",
    tipo: "acceso",
    lat: 7.08444, lng: -73.05189, alt: 1582,
    descripcion:
      "Portón blanco de entrada a la reserva, al subir el camino de piedra que pasa junto a la piscina. Antes de seguir, saluda y pide permiso en la casa principal: desde ahí empieza el sendero hacia las cascadas.",
    fotos: ["videos/entrada-1.mp4", "videos/entrada-2.mp4", "fotos/entrada-1.jpg", "fotos/entrada-2.jpg"],
    verificar: false
  },
  {
    id: "casa", rotulo: "right",
    nombre: "Reserva",
    subtitulo: "Casa y punto de encuentro",
    tipo: "lugar",
    lat: 7.08396, lng: -73.05234, alt: 1567,
    descripcion:
      "Casa principal de la reserva y punto de encuentro, entre jardines y con vista al valle. Aquí se recibe a los visitantes y se pide permiso antes de bajar a las cascadas. El sendero arranca al suroeste de la casa.",
    fotos: ["videos/casa-1.mp4", "videos/casa-2.mp4", "videos/casa-3.mp4", "fotos/casa-3.jpg", "fotos/casa-1.jpg", "fotos/casa-2.jpg", "fotos/casa-4.jpg", "fotos/casa-5.jpg", "fotos/casa-6.jpg", "fotos/casa-7.jpg", "fotos/casa-8.jpg"],
    verificar: false
  },
  {
    id: "glamping", rotulo: "right",
    nombre: "Glamping",
    subtitulo: "Hospedaje",
    tipo: "lugar",
    lat: 7.082508, lng: -73.052184, alt: 1518, // final del ramal del sendero; coincide (4 m) con el GPS de los videos del 20-dic
    descripcion:
      "Glamping de madera con hamaca y vista a la ciudad, sobre el sendero que baja a las cascadas. Un lugar para descansar y escuchar el bosque. Uso exclusivo para huéspedes con reserva; por favor no dejes basura ni restos de comida. Desde aquí hay unos 15 minutos a pie hasta el cruce de senderos.",
    fotos: ["videos/glamping-1.mp4", "videos/glamping-2.mp4"],
    verificar: false
  },
  {
    id: "cruce", sinRotulo: true, rotulo: "left",
    nombre: "Cruce de senderos",
    subtitulo: "Bifurcación",
    tipo: "acceso",
    lat: 7.081161, lng: -73.051875, alt: 1432,
    descripcion:
      "Aquí el sendero se divide. A la derecha (oeste) bajas en unos 20 minutos al Salto del Mono y, siguiendo la quebrada, al Salto del Monito y a la Cascada de los Sueños. A la izquierda (este) llegas a Adán y Eva, El Paraíso y la Cascada de los Masajes. Río abajo, la quebrada La Judía pasa por El Paraíso, Adán y Eva, Masajes, Salto del Mono, Monito y Sueños.",
    fotos: ["videos/cruce-1.mp4", "videos/cruce-2.mp4", "fotos/cruce-1.jpg"],
    verificar: false
  },
  {
    id: "mono", rotulo: "bottom",
    nombre: "Salto del Mono",
    subtitulo: "Cascada",
    tipo: "cascada",
    lat: 7.08061, lng: -73.05254, alt: 1367,
    descripcion:
      "Cascada sobre la quebrada La Judía, a unos 20 minutos a pie desde el cruce de senderos. Su poza invita a quedarse un rato. Rocas resbaladizas: usa calzado que agarre bien en el agua.",
    fotos: ["videos/mono-1.mp4", "videos/mono-2.mp4", "fotos/mono-1.jpg", "fotos/mono-2.jpg"],
    verificar: false
  },
  {
    id: "monito", rotulo: "left",
    nombre: "Salto del Monito",
    subtitulo: "Cascada",
    tipo: "cascada",
    lat: 7.08085, lng: -73.05287, alt: 1371,
    descripcion:
      "Cascada pocos metros quebrada abajo del Salto del Mono. Un buen lugar para detenerse a escuchar el agua. Rocas resbaladizas: ve con precaución.",
    fotos: ["videos/monito-1.mp4", "videos/monito-2.mp4", "fotos/monito-1.jpg", "fotos/monito-2.jpg", "fotos/monito-3.jpg"],
    verificar: false
  },
  {
    id: "suenos", rotulo: "left",
    nombre: "Cascada de los Sueños",
    subtitulo: "Cascada",
    tipo: "cascada",
    lat: 7.080775, lng: -73.053307, alt: 1380, // mediana de 6 fotos con GPS (20-dic)
    descripcion:
      "La última cascada del recorrido, unos 50 m quebrada abajo del Salto del Monito. Un rincón tranquilo para contemplar el agua y el bosque.",
    fotos: ["videos/suenos-1.mp4", "videos/suenos-2.mp4", "fotos/suenos-2.jpg", "fotos/suenos-1.jpg", "fotos/suenos-3.jpg", "fotos/suenos-4.jpg", "fotos/suenos-5.jpg", "fotos/suenos-6.jpg"],
    verificar: false
  },
  {
    id: "adan-eva", rotulo: "top", destacar: true,
    nombre: "Adán y Eva",
    subtitulo: "Cascada doble",
    tipo: "cascada",
    lat: 7.081161, lng: -73.05085, alt: 1405, // GPS de foto (20-dic)
    descripcion:
      "Dos caídas de agua que bajan una junto a la otra, de ahí su nombre. Es la cascada más conocida de la reserva y queda a pocos pasos de El Paraíso.",
    fotos: ["videos/adan-eva-1.mp4", "fotos/adan-eva-2.jpg", "fotos/adan-eva-1.jpg", "fotos/adan-eva-3.jpg"],
    verificar: false
  },
  {
    id: "paraiso", sinRotulo: true, rotulo: "right",
    nombre: "El Paraíso",
    subtitulo: "Cascada",
    tipo: "cascada",
    lat: 7.081064, lng: -73.050686, alt: 1409, // mediana de 2 fotos con GPS (20-dic)
    descripcion:
      "La primera cascada de la quebrada, a pocos metros de Adán y Eva y rodeada de vegetación densa. Disfruta del agua y del silencio sin dejar rastro.",
    fotos: ["fotos/paraiso-1.jpg", "fotos/paraiso-2.jpg"],
    verificar: false
  },
  {
    id: "masajes", rotulo: "right",
    nombre: "Cascada de los Masajes",
    subtitulo: "Cascada",
    tipo: "cascada",
    lat: 7.0807, lng: -73.05144,
    descripcion:
      "Cascada sobre la quebrada La Judía, entre Adán y Eva y el Salto del Mono. Rocas resbaladizas: camina con calma y con calzado que agarre bien en el agua.",
    fotos: [],
    verificar: false
  }
];

/* Senderos dentro de la reserva. Los que dicen aprox: true salen de los waypoints de Wikiloc;
   los que dicen gps: true son recorridos grabados con Strava.
   Para trazarlo exacto, graba el recorrido con Wikiloc / Strava / OsmAnd,
   exporta el GPX y reemplaza estas coordenadas. */
window.SENDEROS = [
  { nombre: "Entrada → Reserva", aprox: true, coords: [
    [7.08444, -73.05189], [7.08434, -73.05188], [7.08426, -73.05196], [7.08417, -73.05208],
    [7.08407, -73.05218], [7.08399, -73.05227], [7.08396, -73.05234]
  ]},
  /* GPS de Strava ("Senderismo por la mañana"). */
  { nombre: "Reserva → inicio del sendero", gps: true, coords: [
    [7.08396, -73.05234], [7.084165, -73.052171], [7.08414, -73.052127],
    [7.083902, -73.052303], [7.083972, -73.052403], [7.083978, -73.052475],
    [7.083801, -73.052451], [7.083704, -73.052476], [7.083687, -73.052434],
    [7.083741, -73.0526], [7.083723, -73.052618], [7.083615, -73.052538],
    [7.083477, -73.052543], [7.083489, -73.05263], [7.08354, -73.052676]
  ]},
  /* Trazado real: GPS de Strava ("Senderismo por la tarde"), simplificado a 2,5 m.
     El GPX original está en la carpeta rutas, fuera del repositorio. */
  { nombre: "Inicio del sendero → cruce → Adán y Eva / El Paraíso", gps: true, coords: [
    [7.08354, -73.052676], [7.083527, -73.052399], [7.083477, -73.052204],
    [7.083598, -73.052012], [7.083503, -73.051941], [7.083232, -73.051901],
    [7.08317, -73.051847], [7.08317, -73.05171], [7.083289, -73.05149],
    [7.08331, -73.051286], [7.083156, -73.05107], [7.083039, -73.051079],
    [7.08292, -73.051309], [7.082912, -73.051544], [7.082839, -73.05171],
    [7.082841, -73.051932], [7.082732, -73.052175], [7.082572, -73.052215],
    [7.082572, -73.052181], [7.082508, -73.052184], [7.082533, -73.052248],
    [7.08262, -73.0523], [7.082802, -73.05226], [7.082699, -73.05238],
    [7.082505, -73.052423], [7.082342, -73.052265], [7.082211, -73.052211],
    [7.082359, -73.051845], [7.081982, -73.052142], [7.082115, -73.052005],
    [7.082189, -73.051863], [7.082006, -73.052032], [7.081713, -73.052128],
    [7.08188, -73.052311], [7.081886, -73.052459], [7.081947, -73.052545],
    [7.081863, -73.0525], [7.081761, -73.052366], [7.081629, -73.052335],
    [7.081506, -73.052129], [7.081378, -73.052043], [7.081599, -73.051726],
    [7.081416, -73.051853], [7.081083, -73.051924], [7.081058, -73.05203],
    [7.081138, -73.051929], [7.081284, -73.051852], [7.081391, -73.051585],
    [7.081153, -73.051747], [7.081162, -73.051558], [7.081204, -73.051451],
    [7.081049, -73.051316], [7.081231, -73.051161], [7.081291, -73.050996],
    [7.081278, -73.050954], [7.081238, -73.050964], [7.08117, -73.050892],
    [7.081196, -73.050766], [7.081113, -73.050683], [7.081114, -73.050622],
    [7.081053, -73.050545], [7.081129, -73.050634], [7.081128, -73.050806],
    [7.081211, -73.050992], [7.08115, -73.051041], [7.081166, -73.051071],
    [7.081085, -73.051042], [7.081093, -73.05117], [7.081022, -73.051151],
    [7.081031, -73.051118]
  ]},
  /* Trazado real: GPS de Strava ("Senderismo por la mañana"), simplificado a 2,5 m.
     Baja del cruce hasta el Salto del Mono y sigue hasta el Salto del Monito. */
  { nombre: "Cruce → Salto del Mono → Salto del Monito", gps: true, coords: [
    [7.081161, -73.051875], [7.081141, -73.051898], [7.08113, -73.051868],
    [7.081177, -73.051811], [7.081055, -73.051897], [7.080986, -73.052008],
    [7.081167, -73.052211], [7.081263, -73.052498], [7.08129, -73.05249],
    [7.08125, -73.052511], [7.081187, -73.052403], [7.081085, -73.052339],
    [7.081144, -73.052556], [7.081102, -73.052524], [7.081075, -73.052553],
    [7.081207, -73.052688], [7.081166, -73.052701], [7.081133, -73.052662],
    [7.081129, -73.052706], [7.081028, -73.052676], [7.080991, -73.052711],
    [7.080959, -73.052659], [7.080995, -73.052626], [7.080979, -73.052569],
    [7.080807, -73.052568], [7.08084, -73.052527], [7.080762, -73.052489],
    [7.080646, -73.05245], [7.080565, -73.052468], [7.080579, -73.052525],
    [7.080704, -73.052487], [7.08067, -73.052523], [7.080706, -73.052602],
    [7.080878, -73.052799], [7.080867, -73.05272], [7.080945, -73.052781],
    [7.08088, -73.052873], [7.080831, -73.052861], [7.080872, -73.052868]
  ]},
  { nombre: "Monito → Sueños", aprox: true, coords: [
    [7.08085, -73.05287], [7.08078, -73.05322], [7.080775, -73.053307]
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
