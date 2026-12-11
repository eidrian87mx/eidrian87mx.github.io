# Portafolio Vivo — Adrián Álvarez Escamilla (v3.0)

Sitio estático bilingüe (ES/EN), con tema claro/oscuro, catálogo filtrable, mapa cartográfico local interactivo (Natural Earth), Innovation Lab y versión imprimible de CV. Diseñado para publicarse directamente en **GitHub Pages** sin servidor backend, sin secretos, sin compilación y sin dependencias externas.

## Estructura del proyecto

```text
.
├── index.html                 # Estructura semántica con rutas relativas
├── styles.css                 # Sistema de diseño editorial tecnológico + modo oscuro + impresión
├── main.js                    # Lógica interactiva, filtros, demos, mapa y accesibilidad
├── portfolio-data.js          # Datos públicos bilingües estructurados (editable)
├── map-data.js                # Cartografía vectorial local (América y México)
├── assets/
│   ├── adrian-escamilla.jpg   # Retrato original local
│   └── favicon.svg            # Icono SVG local
├── .nojekyll                  # Evita procesamiento Jekyll en GitHub Pages
└── README.md                  # Esta guía
```

## Cómo publicar en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo, `portafolio` o `tu-usuario.github.io`) y sube todos los archivos manteniendo la carpeta `assets/`.
2. En el repositorio, abre **Settings → Pages**.
3. En **Build and deployment**, selecciona:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/ (root)`
4. Haz clic en **Save** y espera 1–2 minutos a que GitHub genere la URL pública.
5. Todas las rutas son relativas, por lo que funcionará tanto en `https://tu-usuario.github.io/` como en `https://tu-usuario.github.io/nombre-repo/`.

## Cómo actualizar el contenido

Edita únicamente `portfolio-data.js` (sin tocar el layout):

- **Añadir proyecto:** agrega un objeto al arreglo `projects` con `title {es, en}`, `period`, `cat` (`ai`, `learning`, `build`, `community`, `strategy`), `status` (`done`, `progress`, `proposal`, `review`), `org`, `desc {es, en}`, `tech` y `link` (opcional).
- **Añadir evento o conferencia:** agrega un objeto a `events` con `date`, `period {es, en}`, `title {es, en}`, `place` y `role {es, en}`.
- **Añadir certificación:** agrega un objeto a `creds` con `year` (puede quedar vacío si no hay fecha), `title`, `org` y `status` (`credential`, `role`, `confirmed`, `course`, `review`).
- **Añadir artículo:** agrega un objeto a `articles` con `title {es, en}`, `cat {es, en}`, `url` y `lang`.
- **Añadir lugar al mapa:** agrega el punto en `locations` dentro de `portfolio-data.js` y añade su `id` al arreglo `ids` correspondiente en `map-data.js` (`americas` o `mexico`).

## Verificación local rápida

Puedes abrir `index.html` directamente en el navegador o servirlo localmente con:

```bash
python3 -m http.server 8000
```

y abrir `http://localhost:8000`.
