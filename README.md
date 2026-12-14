# Minuto 90 VIP

Sitio web de Minuto 90 VIP, café y restaurante futbolero en Tunja (Av. Colón #10-21).
Partidos en vivo, carta completa con precios y reservas por WhatsApp.

## Estructura

- `index.html`: la página completa (HTML, CSS y JavaScript en un solo archivo).
- `img/`: logo, afiches de partidos y foto de La Trionda 90.

Es un sitio estático, sin build: se puede abrir `index.html` directamente en el navegador.

## Publicar en Vercel

1. En Vercel, **Add New → Project** e importar este repositorio.
2. Framework Preset: **Other**. Sin comando de build ni directorio de salida.
3. **Deploy**.

## Editar la carta

Los platos y precios están en el arreglo `carta` dentro del `<script>` de `index.html`.
Cada producto es un texto `"Nombre|precio|descripción"`; un `*` al inicio lo marca como estrella.
