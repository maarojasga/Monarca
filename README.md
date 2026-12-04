# Monarca · Chocolatería & Floristería

Sitio web estático (HTML, CSS y JavaScript, sin dependencias).

## Ver el sitio
Abre `index.html` en el navegador, o publícalo gratis en GitHub Pages, Netlify o Vercel.

## Personalizar
Todo lo editable está en **`js/config.js`**:
- `whatsapp`: número con indicativo (ej. `573001234567`). Los pedidos llegan aquí.
- `telefono`, `direccion`, `horario`, `instagram`, `mapa`.
- `productos`: nombre, categoría, precio (`null` = "Precio a consultar"), descripción y `foto`.

Para usar fotos reales, guárdalas en `img/productos/` y pon la ruta en `foto`
(ej. `"img/productos/ramo-rosas.jpg"`). Sin foto se muestra una ilustración.
