# León XIV en Sudamérica

Cronología y mapa del Viaje Apostólico de León XIV a Uruguay, Argentina y Perú (6 al 17 de noviembre de 2026), acto por acto, según el programa oficial difundido por la Oficina de Prensa de la Santa Sede el 21 de septiembre de 2026.

Sitio estático, sin compilación ni dependencias locales: HTML, CSS y JavaScript plano. Se publica directamente con GitHub Pages.

## Estructura

```
index.html            Página
assets/style.css      Estilos (modo claro y oscuro)
assets/app.js         Cronología, filtros y mapa
data/itinerario.js    Programa del viaje (actos, lugares, coordenadas)
data/documentos.js    Textos y videos oficiales de vatican.va, intervenciones fuera de programa y recursos
.nojekyll             Evita que GitHub Pages procese el sitio con Jekyll
```

## Publicar en GitHub Pages

1. Crear un repositorio nuevo (por ejemplo `leon-xiv-sudamerica-2026`) y subir estos archivos a la rama `main`.
2. En el repositorio: Settings, Pages. En «Build and deployment», elegir «Deploy from a branch», rama `main`, carpeta `/ (root)`.
3. A los pocos minutos el sitio queda en `https://<usuario>.github.io/leon-xiv-sudamerica-2026/`.

Desde la terminal:

```bash
git init
git add .
git commit -m "Cronología del viaje de León XIV a Sudamérica"
git branch -M main
git remote add origin https://github.com/<usuario>/leon-xiv-sudamerica-2026.git
git push -u origin main
```

Para verlo en local alcanza con abrir `index.html` en el navegador (los datos se cargan como script, no con `fetch`, así que funciona también desde `file://`).

## Editar los datos

Todo está en `data/itinerario.js`. Cada acto tiene esta forma:

```js
{ fecha: "2026-11-09", hora: "11:30", tz: "-03:00", pais: "AR", ciudad: "Buenos Aires",
  tipo: "misa", titulo: "Santa Misa", lugar: "Monumento de los Españoles, Palermo",
  coords: [-34.5750, -58.4155],
  textos: [ { tipo: "Homilía", url: "https://www.vatican.va/..." } ] }
```

- `hora` es hora local del lugar; `tz` es el desfase UTC en noviembre de 2026 (Roma +01:00, Uruguay y Argentina −03:00, Perú −05:00). Con eso el sitio calcula qué actos ya ocurrieron, cuál es el próximo y la opción «Ver en mi hora».
- `tipo`: `misa`, `oracion`, `encuentro`, `visita`, `ceremonia`, `traslado` o `privado`.
- `aprox: true` marca coordenadas aproximadas. Conviene revisarlas antes de citar el mapa.
- Los enlaces a textos y videos están en `data/documentos.js`, en `enlaces`, con la clave `"AAAA-MM-DD HH:MM"` del acto. Tipo `texto` apunta a la página del acto en vatican.va; tipo `video`, al registro de Vatican News en YouTube.
- `actosExtra` reúne lo que la Santa Sede publicó sin figurar en el programa anunciado (palabras en los vuelos, saludos desde la Nunciatura y la residencia episcopal, almuerzo en Florida). Los que no tienen horario oficial llevan `sinHora: true`; los que ocurrieron en vuelo, `sinMapa: true`.
- Al actualizar, cambiar también `actualizado` al comienzo del archivo.

## Funciones

- Cronología día por día con filtros por país, tipo de acto, traslados y «Sólo con texto oficial».
- Mapa del recorrido; un clic en un acto lleva al lugar.
- Horarios locales o convertidos a la zona de quien mira.
- «Descargar lo filtrado (JSON)»: exporta los actos visibles con sus enlaces, útil para armar un corpus.

## Fuentes

- Santa Sede, página oficial del viaje en vatican.va (programa, textos y videos), consultada el 27/11/2026.

- Vatican News, «Así será el Viaje Apostólico de León XIV a Uruguay, Argentina y Perú» (21/09/2026).
- Sala Stampa della Santa Sede, programa oficial del viaje (21/09/2026).
- ACI Prensa / EWTN News, programa completo del viaje (21/09/2026).
- Sitio oficial de la visita a Uruguay: papaleonuruguay.uy.



## Créditos técnicos

Mapa con [Leaflet](https://leafletjs.com/) y teselas de [CARTO](https://carto.com/) sobre datos de [OpenStreetMap](https://www.openstreetmap.org/copyright). Tipografías Alegreya y Alegreya Sans (Huerta Tipográfica) vía Google Fonts.
