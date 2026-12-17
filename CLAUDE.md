# Valca Creadoras · páginas

Páginas públicas de https://creadoras.valca.com.ar (GitHub Pages, rama `main`, dominio en `CNAME`).

- `aplicar.html` (landing de postulación) · `creadora.html` (app de la creadora) · `panel.html` (panel del equipo) ·
  `sumate.html` (veteranas) · `whatsapp.html` (bandeja de WhatsApp).
- Links cortos: carpetas `valca/…` y `valcachile/…` con un `index.html` que redirige conservando `t=`, `ref=` y el resto.
- Todo el contenido (textos, kits, cupos, bonos, guiones) sale de la API: se cambia en el repo privado
  `valca-ar/creadoras-backend`, no acá. **El manual completo está en el `CLAUDE.md` de ese repo.**
- Publicar = push a `main` (tarda 1-2 minutos). Este repo es público: nunca poner claves ni datos de creadoras.
- **Estilo visual (17/12)**: `marca.css` + `marca.js` (cargados en el `<head>` de las 5 páginas, `<html data-p="…">`)
  pisan colores/letras de la API con el estilo de valca.cl/pages/retail en versión clara (Jost, Inter, crema, tinta #14222E).
  `marca.js` cambia el `hex` de cada kit por el color oficial del producto y pone `<html data-kit>` con el kit de la creadora
  (color y foto de `img/productos/`). Para cambiar la estética se toca esto, no las páginas. Al editar, subir `?v=` en los 5 `<head>`.
