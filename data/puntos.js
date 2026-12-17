/*
  PUNTOS DE INTERÉS — Reserva Natural La Victoria (Hacienda La Judía)
  Floridablanca, Santander, Colombia

  Este es el único archivo que hay que editar para cambiar el contenido del mapa.

  - lat / lng: coordenadas en grados decimales (puedes copiarlas de Google Maps:
    clic derecho sobre el punto > copiar coordenadas).
  - fotos: rutas a imágenes dentro de la carpeta /fotos. Ejemplo:
      fotos: ["fotos/salto-del-mono-1.jpg", "fotos/salto-del-mono-2.jpg"]
    Si la lista está vacía, el mapa muestra "Foto próximamente".
  - verificar: true marca los datos que conviene confirmar en sitio.
    Cuando lo confirmes, cámbialo a false (o bórralo).

  Fuentes de las coordenadas: rutas públicas de Wikiloc
  ("Reserva Natural La Victoria", dab1927, 2022, y "Barrio El Carmen – Reserva
  Natural La Victoria – Hacienda La Judía – Glorieta Tona K16", 2025).
  Ambas coinciden en la posición de la entrada y de las cascadas.
*/

/* Clave gratuita de CARTO (restringida a parrajesus.github.io). Bórrala para usar el fondo de Esri. */
window.CARTO_KEY = "cb1_5ric_1_d72b3328f36d9cbf2c5880b3";

window.PUNTOS = [
  {
    id: "casa", rotulo: "right",
    nombre: "Casa principal",
    subtitulo: "Hacienda La Judía",
    tipo: "lugar",
    lat: 7.084443, lng: -73.051891, alt: 1582,
    descripcion:
      "Corazón de la Reserva Natural La Victoria. Punto de llegada, recepción de visitantes y lugar para pedir indicaciones antes de bajar a las cascadas.",
    fotos: [],
    verificar: false
  },
  {
    id: "cabana", rotulo: "left",
    nombre: "Cabaña",
    subtitulo: "Hospedaje",
    tipo: "lugar",
    lat: 7.083963, lng: -73.052309, alt: 1584,
    descripcion: "Cabaña de la hacienda, a pocos pasos de la casa principal.",
    fotos: [],
    verificar: true
  },
  {
    id: "entrada", rotulo: "bottom",
    nombre: "Entrada a la reserva",
    subtitulo: "Inicio del sendero",
    tipo: "acceso",
    lat: 7.08354, lng: -73.052676, alt: 1565,
    descripcion:
      "Portón de acceso a la reserva. Desde aquí el sendero desciende entre bosque hacia la quebrada La Judía. Por favor pide permiso en la casa antes de entrar.",
    fotos: [],
    verificar: false
  },
  {
    id: "cruce", rotulo: "left",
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
    lat: 7.080425, lng: -73.05225, alt: 1400,
    descripcion:
      "La cascada más baja del recorrido, sobre la quebrada La Judía. Rocas resbaladizas: camina con calzado que agarre bien en el agua.",
    fotos: [],
    verificar: false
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
    id: "pozo", rotulo: "left",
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
    id: "paraiso", rotulo: "right",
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
    id: "judia", rotulo: "top",
    nombre: "Cascada La Judía",
    subtitulo: "Fuera de la reserva · 1,4 km",
    tipo: "cercano",
    lat: 7.091482, lng: -73.056349, alt: 1294,
    descripcion:
      "Cascada pública de unos 15 m sobre la vía alterna al Cerro del Santísimo. No forma parte de la reserva, pero queda cerca y se pasa en el camino desde Floridablanca.",
    fotos: [],
    verificar: false
  }
];

/* Sendero dentro de la reserva (aproximado a partir de los waypoints de Wikiloc).
   Para trazarlo exacto, graba el recorrido con Wikiloc / Strava / OsmAnd,
   exporta el GPX y reemplaza estas coordenadas. */
window.SENDEROS = [
  { nombre: "Casa → entrada", aprox: true, coords: [
    [7.084443, -73.051891], [7.083963, -73.052309], [7.08354, -73.052676]
  ]},
  { nombre: "Entrada → cruce", aprox: true, coords: [
    [7.08354, -73.052676], [7.083476, -73.052135], [7.082545, -73.052124],
    [7.082, -73.052072], [7.081161, -73.051875]
  ]},
  { nombre: "Cruce → Salto del Mono", aprox: true, coords: [
    [7.081161, -73.051875], [7.080425, -73.05225]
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
