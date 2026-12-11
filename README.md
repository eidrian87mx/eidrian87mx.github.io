# Adrián Escamilla · Living Portfolio v2.0

Sitio estático bilingüe, sin backend, claves, dependencias de compilación ni CDN. Corte: 10 de diciembre de 2026. Incluye retrato local, mapa de trayectoria y dos demostraciones funcionales.

## Vista previa
Abre `index.html` manteniendo toda la estructura de carpetas. También se entrega un HTML autónomo separado con imagen, mapa, CSS y JS embebidos.

## GitHub Pages
1. Crea un repositorio nuevo e independiente (público). Para un sitio de usuario, usa `<usuario>.github.io`. Para sitio de proyecto, usa cualquier nombre.
2. Descomprime el ZIP y sube **todo el contenido** a la raíz del repositorio, incluida la carpeta `assets` y `.nojekyll`.
3. En Settings → Pages → Build and deployment, elige Deploy from a branch, `main`, `/ (root)` y Save.
4. Abre la URL indicada por Pages. Todos los recursos usan rutas relativas, por lo que funciona también en una URL de repositorio de proyecto.
5. Antes de publicar, revisa los enlaces y las evidencias autorizadas.

## Archivos
- `index.html`: estructura y traducciones estáticas.
- `styles.css`: diseño editorial, responsive, impresión y modo oscuro.
- `portfolio-data.js`: proyectos, roles, formación, credenciales, eventos, publicaciones, cronología, competencias y lugares. Los registros bilingües tienen `es` y `en`.
- `map-data.js`: geometrías locales del mapa. Cartografía base: Natural Earth, dominio público (https://www.naturalearthdata.com/about/terms-of-use/). Vista internacional de América y vista de México central; no representa rutas ni sedes precisas.
- `main.js`: buscador, filtros, idioma, tema, mapa interactivo, CV y demos.
- `assets/adrian-escamilla.jpg`: retrato suministrado por Adrián, optimizado y sin EXIF. Para sustituirlo, conserva el nombre de archivo o actualiza la ruta relativa.
- `assets/favicon.svg`: monograma.
- `.nojekyll`: publicación estática.

## Actualizar sin rehacer la página
Añade entradas a `portfolio-data.js` conservando su esquema. Para un lugar nuevo, agrega coordenadas, tipo de participación (`base`, `physical`, `virtual` o `reported`), descripción bilingüe y su ID en `map-data.js` en una vista geográfica pertinente. Actualiza también `markerText` en `main.js`. Mantén diferenciadas actividades realizadas, propuestas y compromisos futuros. El mapa de Ontario indica colaboración virtual, no viaje; Tri-Association conserva la distinción entre sede anunciada e impartición reportada. Fecha exacta del meetup de Puebla pendiente; no inventarla.

## Reglas de contenido y privacidad
La versión 2 respeta las correcciones de Adrián. Aptis B2 solo en certificaciones, con fecha no indicada. No atribuir estudios de doctorado: la colaboración fue desarrollo de SCORM. No publicar la base maestra privada, informes originales, contratos, datos de estudiantes/terceros, enlaces internos, identificadores ni materiales de clientes sin autorización. No se incluyen cifras de impacto sin verificar. Los artículos y referencias externas pueden requerir iniciar sesión; no han sido verificados individualmente. El CV se obtiene con el botón de impresión y Guardar como PDF. Las demos son nuevas, con datos sintéticos, no reproducciones de trabajos de clientes.
