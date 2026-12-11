---
name: invitacion-boda-jerson-gabriela
description: Datos y puntos editables de la invitación de boda country de Jerson y Gabriela (carpeta boda-jerson-gabriela/). Úsala para completar o cambiar fecha, padres, lugares, itinerario, vestimenta, WhatsApp, música, ilustraciones o invitados de esa boda.
---

# Boda Jerson & Gabriela (estilo country)

Carpeta: `boda-jerson-gabriela/` · URL general `/boda-jerson-gabriela/` · personalizada `/boda-jerson-gabriela/?i=<id>`.
Contexto general y formato de listas: skill `invitaciones-admin`.

## Archivos

| Archivo | Contenido |
|---|---|
| `config.js` | **Todos los datos del evento** (`window.EVENTO`). Es lo único que normalmente se edita |
| `invitados.js` | Lista de invitados (`INVITADOS_DB["boda-jerson-gabriela"]`) |
| `index.html` | Plantilla: lee `config.js` con atributos `data-cfg="ruta.del.dato"` y `data-cfg-href="..."`; decoraciones dibujadas en SVG/CSS |
| `source/` | Vacía por ahora; aquí va `cancion.mp3` (ruta en `config.musica`; si no existe, el botón de música se oculta) |

## `config.js` (`window.EVENTO`)

`id` (= nombre de la carpeta), `novios {novio, novia, hashtag}`, `fecha` (`AAAA-MM-DDTHH:MM`, alimenta la cuenta regresiva), `fechaTexto {diaSemana, dia, mes, anio, hora}`, `frase`, `versiculo {texto, cita}`, `padres {novio[2], novia[2]}`, `ceremonia`/`recepcion {lugar, detalle, hora, direccion, mapa}`, `itinerario[] {hora, titulo, icono FontAwesome}`, `vestimenta {titulo, descripcion, nota, colores[]}`, `regalos {texto, nota}`, `confirmacion {fechaLimite, whatsapp}`, `musica`.

Cambiar fecha: actualizar **`fecha` y `fechaTexto` juntos** (no se derivan uno del otro).

## Valores aún "POR CONFIRMAR" (de ejemplo, no reales)

Fecha (17-abr-2027 3:00 PM), nombres de los padres, lugar y dirección de ceremonia/recepción, enlaces de mapa, fecha límite de confirmación, número de WhatsApp, itinerario, y los invitados de ejemplo (`fam-ejemplo-uno`, etc.). Pedirle los datos reales al usuario y reemplazarlos; no dar por válidos los de ejemplo.

## Links personalizados (`?i=<id>`)

`detectarInvitado()` en `index.html` busca el `id` en la lista y: muestra "Invitación especial para <nombre>" y su número de pases, y al pulsar "Confirmar" salta la búsqueda y abre directo su confirmación (WhatsApp). Sin `?i=` (o con id inexistente) usa el buscador por nombre. Ventaja: privacidad (no ve a los demás) y menos errores de confirmación.

## Notas

- Decoraciones SVG porque la generación de imágenes falló por cuota; si se generan ilustraciones, guardarlas en `source/` (fondo blanco, se mezclan con `mix-blend-multiply`) y referenciarlas con rutas relativas.
- Paleta country: marrón `#5b3a29`, óxido `#a5532e`, vino `#7a2e2e`, oliva `#8a9a6b`, arena `#c9a66b`. Fuentes: Alex Brush (script) y fuente western para títulos.
- Tras editar `index.html`, validar con `node --check` sobre los scripts inline.
