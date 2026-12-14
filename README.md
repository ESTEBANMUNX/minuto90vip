# Minuto 90 VIP

Sitio web de Minuto 90 VIP, café y restaurante futbolero en Tunja (Av. Colón #10-21).
Partidos en vivo, carta completa con precios y reservas por WhatsApp.

## Estructura

- `index.html`: la página (HTML y CSS).
- `app.js`: el JavaScript (cartelera, alineación, carta, reloj y reservas).
- `img/`: logo, afiches de partidos y foto de La Trionda 90.
- `fonts/`: tipografías alojadas en el propio sitio (Big Shoulders Display, Geist, Instrument Serif).
- `vercel.json`: cabeceras de seguridad (CSP, HSTS, etc.) y caché.
- `og.jpg`: imagen de vista previa al compartir el enlace.
- `robots.txt` y `sitemap.xml`: para buscadores.

Es un sitio estático, sin build: se puede abrir `index.html` directamente en el navegador.

## Publicar en Vercel

1. En Vercel, **Add New → Project** e importar este repositorio.
2. Framework Preset: **Other**. Sin comando de build ni directorio de salida.
3. **Deploy**.

## Editar la carta

Los platos y precios están en el arreglo `carta` dentro de `app.js`.
Cada producto es un texto `"Nombre|precio|descripción"`; un `*` al inicio lo marca como estrella.

## Seguridad

`vercel.json` aplica una política de seguridad de contenido (CSP) estricta: solo se cargan
scripts, fuentes e imágenes del propio sitio. Si algún día agregas un servicio externo
(Google Analytics, un mapa embebido, un widget), hay que añadir su dominio a la CSP o el
navegador lo bloqueará.
