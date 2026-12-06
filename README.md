# VOCES

Red social de comentarios anónimos. HTML, CSS y JavaScript puros, sin dependencias.

## Estructura
- `index.html`: página y marcado
- `css/styles.css`: diseño, modo claro/oscuro, animaciones
- `js/data.js`: publicaciones ficticias
- `js/store.js`: capa de datos (único punto a reemplazar para conectar una base de datos)
- `js/app.js`: interfaz e interacciones

## Publicar en GitHub Pages
1. Crea un repositorio y sube estos archivos a la raíz.
2. En Settings > Pages, elige la rama `main` y la carpeta `/ (root)`.
3. Tu sitio quedará en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

Para probar en local, abre `index.html` o ejecuta `python3 -m http.server`.
