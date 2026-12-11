# Qué Detallazo Perú 🎁

Web de presentación para [@quedetallazoperu](https://www.instagram.com/quedetallazoperu).
HTML, CSS y JavaScript puros: no necesita instalar nada.

## Estructura

```
quedetallazo/
├── index.html            → estructura de la página (secciones)
├── css/
│   ├── variables.css     → colores, fuentes, sombras (la "marca")
│   ├── base.css          → reset y utilidades generales
│   ├── components.css    → botones, menú, WhatsApp flotante...
│   ├── sections.css      → estilos de cada sección
│   └── responsive.css    → ajustes para tablet y celular
├── js/
│   ├── config.js         → ✏️ WhatsApp, Instagram, anuncios, cuenta regresiva
│   ├── data.js           → ✏️ productos, ocasiones, pasos, galería, FAQ
│   ├── render.js         → convierte data.js en HTML
│   ├── ui.js             → interacciones (menú, filtros, animaciones)
│   └── main.js           → arranque de la app
└── img/                  → aquí van tus fotos
```

## Cómo editar (lo más común)

| Quiero... | Archivo |
|---|---|
| Cambiar el número de WhatsApp | `js/config.js` → `whatsapp` |
| Agregar / quitar un producto | `js/data.js` → `products` |
| Poner precio a un producto | `js/data.js` → `price: "S/ 89"` |
| Usar fotos reales | Sube la foto a `img/` y pon `image: "img/mi-foto.jpg"` |
| Cambiar la campaña (Navidad → San Valentín) | `js/config.js` → `campaign` y `announcements` |
| Cambiar los colores | `css/variables.css` |
| Agregar una categoría al filtro | `js/data.js` → `categories` (y úsala en los productos) |
| Agregar una sección al menú | Crea la `<section id="...">` en `index.html` y añádela en `js/data.js` → `nav` |

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `quedetallazo`).
2. Sube **todo el contenido** de la carpeta (manteniendo las carpetas `css/`, `js/` e `img/`).
3. Ve a **Settings → Pages**.
4. En **Source** elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
5. En 1–2 minutos tu web estará en `https://TU-USUARIO.github.io/quedetallazo/`.
