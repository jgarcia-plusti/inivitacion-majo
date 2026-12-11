---
name: invitacion-xv-maria-jose
description: Datos y puntos editables de la invitación de XV Años de María José (carpeta xv-maria-jose/). Úsala para cambiar fecha, lugar, mapa, WhatsApp, música, imágenes o la lista de invitados de esa invitación.
---

# Invitación XV Años María José

Carpeta: `xv-maria-jose/` · URL: `/xv-maria-jose/` · Estilo: elegante azul y dorado, fuentes Great Vibes + Cinzel, con sobre animado.
Contexto general y formato de listas: skill `invitaciones-admin`.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Toda la página y su lógica (un solo archivo, textos escritos directamente en el HTML) |
| `invitados.js` | Lista de invitados (`INVITADOS_DB["xv-maria-jose"]`; define también `var invitadosData` por compatibilidad: no quitarlo) |
| `source/element1-6.png` | Ilustraciones florales/decorativas |
| `source/cancion.mp3` | Música de fondo |

## Puntos editables en `index.html` (no hay config.js; buscar el texto)

- **Fecha del contador**: `new Date(2026, 10, 22, 17, 0, 0)` (mes base 0: 10 = noviembre). Actual: 22-nov-2026 5:00 PM.
- **Textos de fecha**: "22 · Noviembre · 2026" y "22 de noviembre a las 5:00 P.M.".
- **Lugar**: "Restaurante Los Cebollines" (ceremonia y recepción, dos secciones) y los dos links de Google Maps (`maps/search/?api=1&query=...`).
- **WhatsApp que recibe confirmaciones**: `const numeroWhatsApp = "50239792925"` (formato internacional sin `+`).
- **Colores**: variables CSS `--blue-theme`, `--gold-theme`, etc. al inicio del `<style>`.
- **Música**: `<source src="source/cancion.mp3">`.

## Invitados y links

- Link **general**: no lee `?i=`. El invitado busca su nombre en el modal de confirmación y se confirma por WhatsApp.
- `invitados.js`: `{ id, nombre, pases_totales, confirmed }`. Editarlo a mano o desde el admin (exportar y reemplazar).

## Notas

- Evento previsto el 22-nov-2026; si ya pasó, preguntar al usuario antes de cambiar la fecha o archivar la invitación.
- No mover `index.html` a otra ruta sin actualizar las rutas relativas de `source/` e `invitados.js`.
- Mantener intacta esta invitación al modificar el admin o la boda (el usuario pidió conservarla).
