# emivir.dev

Sitio web estático de **emivir.dev** — páginas web simples, rápidas y claras para negocios, emprendedores, profesionales independientes y proyectos.

## Estructura

- `index.html`, `styles.css`, `script.js` — Sitio principal en HTML, CSS y JavaScript puros (sin paso de compilación).
- `sobre-mi/index.html` — Página personal (con datos demo marcados en comentarios listos para personalizar).
- `terminos/index.html`, `privacidad/index.html` — Condiciones del servicio y política de privacidad.
- `404.html` — Página de error personalizada.
- `previews/` — Capturas de muestra de los proyectos (`academia119.webp`, `migraventura.webp`, `ccer.webp`).
- `favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png` — Íconos de navegador y dispositivo.
- `og-image.png` — Tarjeta Open Graph (1200×630) para vistas previas en WhatsApp y redes.
- `robots.txt`, `sitemap.xml` — Archivos base para buscadores.
- `_headers` — Cabeceras de seguridad y caché para Cloudflare Pages.

## Despliegue en Cloudflare Pages

- **Framework preset:** `None`
- **Build command:** *(vacío)*
- **Build output directory:** `/`
