---
name: invitaciones-admin
description: Guía general del proyecto "inivitacion-majo", un admin de invitaciones web estáticas (HTML + Tailwind CDN). Úsala al agregar una nueva invitación, editar el panel admin de la raíz, cambiar el formato de las listas de invitados, generar links personalizados o publicar en GitHub Pages. Para tareas de una invitación concreta usa también su skill específica.
---

# Admin de invitaciones (proyecto general)

Sitio estático sin build ni backend. Cada invitación vive en su carpeta y el panel admin de la raíz las gestiona.

## Estructura

```
/index.html                      Panel admin (lista invitaciones, invitados, links, WhatsApp)
/xv-maria-jose/                  Invitación XV Años María José   (skill: invitacion-xv-maria-jose)
/boda-jerson-gabriela/           Boda country Jerson & Gabriela  (skill: invitacion-boda-jerson-gabriela)
/<nueva-invitacion>/             Una carpeta por invitación
```

Rutas públicas (raíz del sitio, p. ej. GitHub Pages `https://jgarcia-plusti.github.io/inivitacion-majo/`):
`/` admin · `/xv-maria-jose/` · `/boda-jerson-gabriela/` · `/boda-jerson-gabriela/?i=<id>`

## Formato de la lista de invitados (igual en todas)

Cada carpeta tiene un `invitados.js` que se registra en `window.INVITADOS_DB[<id-invitacion>]`:

```js
window.INVITADOS_DB = window.INVITADOS_DB || {};
window.INVITADOS_DB["<id-invitacion>"] = [
  { "id": "fam-lopez", "nombre": "Familia López", "pases_totales": 4, "confirmed": false }
];
```

- `id`: único, minúsculas, sin espacios ni acentos (se usa en `?i=id`).
- `pases_totales`: entero ≥ 1. `confirmed`: booleano (solo informativo; lo marca el admin a mano).
- El `<id-invitacion>` debe ser igual al nombre de la carpeta.
- Las páginas no ordenan ni validan: ordenan por nombre al mostrar. No dupliques `id`.

## Agregar una invitación nueva

1. Crear `<carpeta>/` con `index.html`, `invitados.js` (formato de arriba) y `source/` para imágenes y música. Rutas relativas dentro de la carpeta (nunca absolutas con `/`), para que funcione en subcarpetas de GitHub Pages.
2. En `/index.html` (raíz): añadir `<script src="<carpeta>/invitados.js">` (y `config.js` si lo tiene) y un objeto en el arreglo `INVITACIONES` (`id`, `titulo`, `tipo`, `icono`, `color`, `carpeta`, `fecha`, `personalizado`).
3. `personalizado: true` solo si la página lee `?i=<id>` (ver la boda como referencia: `detectarInvitado()`).
4. Crear una skill `.agents/skills/invitacion-<carpeta>/SKILL.md` documentando sus datos editables.

## Panel admin (`/index.html`)

- Los cambios se guardan como borrador en `localStorage` (clave `admin-invitados:<id>`). **No escribe archivos**: para publicar, "Copiar invitados.js"/"Descargar" y reemplazar `<carpeta>/invitados.js`, luego commit.
- Genera links por invitado y mensaje de WhatsApp (`wa.me`).
- El panel es público y sin contraseña: cualquiera con la URL ve los invitados. Si se pide protegerlo, moverlo a una ruta menos obvia o agregar autenticación externa.

## Convenciones

- Idioma de la UI y de los textos: español (es-MX / Guatemala).
- Tailwind por CDN, Font Awesome 6 por CDN; sin dependencias ni build.
- Tras editar JS inline, validar sintaxis: extraer los `<script>` y correr `node --check`.
- Mover archivos con `git mv`/`git rm` para conservar historial. El push requiere credenciales del usuario: si falla por autenticación, avisar en lugar de intentar saltarlo.
