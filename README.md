# Mapa de la Reserva Natural La Victoria

Mapa web de las cascadas y puntos de interés de la Reserva Natural La Victoria
(vereda La Judía), Floridablanca, Santander. Es un sitio estático: no necesita
servidor ni base de datos, y se publica gratis con GitHub Pages.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El mapa interactivo que ven los visitantes en su celular. |
| `imprimir.html` | Versión para imprimir (A4 horizontal) con lista de lugares y código QR. |
| `data/puntos.js` | **Lo único que hay que editar**: lugares, coordenadas, textos y fotos. |
| `fotos/` | Aquí van las fotos de cada lugar. |
| `assets/` | Estilos, lógica del mapa, ícono y QR. |

## Agregar fotos

1. Copia las fotos a la carpeta `fotos/` con nombres simples, sin espacios ni tildes:
   `salto-del-mono-1.jpg`, `adan-y-eva-1.jpg`…
2. Redúcelas a unos 1600 px de ancho (pesan menos y cargan rápido en el monte).
3. En `data/puntos.js`, en el lugar que corresponda, escribe:
   `fotos: ["fotos/salto-del-mono-1.jpg", "fotos/salto-del-mono-2.jpg"],`

## Publicar en GitHub Pages

1. Crea un repositorio público en GitHub llamado `Reserva-La-Victoria`.
2. Sube todo el contenido de esta carpeta (botón *Add file → Upload files*).
3. En el repositorio: *Settings → Pages → Source: Deploy from a branch → main / (root)*.
4. En un par de minutos el mapa queda en
   `https://parrajesus.github.io/Reserva-La-Victoria/`

## QR e impresión

- Abre `https://parrajesus.github.io/Reserva-La-Victoria/imprimir.html`, espera a que
  cargue el mapa y pulsa **Imprimir / guardar PDF**. El QR de esa hoja se genera
  solo con la dirección real del sitio.
- `assets/qr.png` y `assets/qr.svg` son el QR suelto (para un letrero o un sticker),
  hecho para `https://parrajesus.github.io/Reserva-La-Victoria/`. Si el repositorio
  tiene otro nombre, hay que regenerarlo.
- Para otro fondo en la hoja impresa: `imprimir.html?capa=topo` o `?capa=satelite`.

## Fuentes y créditos

- Coordenadas de cascadas y entrada: rutas públicas de Wikiloc
  ([Reserva Natural La Victoria](https://es.wikiloc.com/rutas-senderismo/reserva-natural-la-victoria-91970228),
  [Barrio El Carmen – Reserva Natural La Victoria – Hacienda La Judía](https://es.wikiloc.com/rutas-senderismo/barrio-el-carmen-reserva-natural-la-victoria-hacienda-la-judia-glorieta-tona-k16-201907336)).
- Quebrada La Judía: © colaboradores de OpenStreetMap (ODbL).
- Mapas base: Esri (fondo claro, relieve y satélite) y OpenTopoMap. No necesitan clave.
  Si prefieres el fondo de CARTO, pide una clave gratuita en carto.com/basemaps/apikey
  y agrega `window.CARTO_KEY = "tu-clave";` al inicio de `data/puntos.js`.
- Los senderos dibujados son **aproximados**. Para trazarlos exactos, graba el
  recorrido con el GPS del celular (Wikiloc, OsmAnd o Strava) y reemplaza las
  coordenadas de `SENDEROS` en `data/puntos.js`.

## Usar sin internet

- `sw.js` (service worker) y `manifest.webmanifest` hacen que el mapa se pueda instalar
  ("Agregar a la pantalla de inicio") y que abra sin señal después de abrirlo una vez con
  internet. Se guardan solos: las páginas, los datos, las fotos, Leaflet y las tipografías.
- Los videos (unos 16 MB) también se guardan solos, en segundo plano, apenas el sitio abre con
  conexión (wifi o datos). En total son unos 25 MB. El botón **Descargar todo para usar sin
  internet** muestra el progreso o reintenta si algo faltó. Para que los videos se guarden
  solo con el botón, cambia `VIDEOS_AUTOMATICOS` a `false` en `assets/mapa.js`.
- Del fondo del mapa (satélite, relieve) solo queda guardado lo que el visitante ya miró
  (hasta 600 teselas). No se descarga por adelantado porque los servicios de mapas no lo permiten.
- **Descargar sendero (GPX)** arma en el celular un archivo con los senderos, la quebrada y
  los 10 lugares, para abrirlo en Organic Maps, OsmAnd o Wikiloc, que funcionan sin señal.
- Cuando cambies archivos del sitio, sube `VERSION` en `sw.js` (por ejemplo `"v2"`) para
  que los celulares que ya lo tenían guardado descarguen la versión nueva.
- En iPhone, Safari puede borrar lo guardado si el sitio no se usa por varias semanas.
