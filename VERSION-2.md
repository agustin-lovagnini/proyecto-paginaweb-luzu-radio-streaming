# Versión 2: plan y checklist

Este archivo reúne las ideas, los datos preliminares y las tareas pendientes de la versión 2. Marcar una casilla cuando el trabajo esté terminado y comprobado.

Usar este archivo como checklist de tareas pendientes. A medida que se completen cambios, registrarlos en `CHANGELOG.md` como historial de lo realizado; crearlo cuando se registre el primer cambio de la aplicación.

## Criterios del proyecto

- [ ] Mantener React, Vite, JavaScript y CSS común. No incorporar Next.js, TypeScript ni Tailwind.
- [ ] Reutilizar los componentes y la estructura existentes; evitar cambios ajenos a cada tarea.
- [ ] Revisar y aprobar la propuesta de cada cambio antes de implementarlo.
- [ ] No instalar dependencias innecesarias ni hacer commits, push o despliegues sin autorización.

## Idiomas y diseño

- [ ] Incorporar idiomas con i18next y definir qué idiomas se ofrecerán.
- [ ] Evaluar una actualización del diseño con Impeccable.

## Contacto de WhatsApp

- [ ] Corroborar en una fuente oficial vigente el número mostrado en la imagen proporcionada: **11 5474 0668** (Argentina). La búsqueda inicial encontró referencias no oficiales, pero no confirmó su vigencia ni si corresponde a todo LUZU o a un programa concreto.
- [ ] Una vez confirmado, revisar y actualizar el contacto del proyecto donde corresponda.

## Redes oficiales y pie de página

Enlaces proporcionados por el usuario para el canal:

- YouTube: https://www.youtube.com/@luzutv
- Twitch: https://www.twitch.tv/luzu_tv
- Spotify: https://open.spotify.com/user/g3v5ig2ziph2z2oyo6facnx1j
- Instagram: https://www.instagram.com/luzutv/
- TikTok: https://www.tiktok.com/@luzutvok?_r=1&_t=ZS-94bQ1baySF3

- [ ] Revisar los enlaces de redes del sitio y usar las direcciones proporcionadas donde corresponda. El enlace actual de YouTube en `src/data/redesSociales.js` apunta a una transmisión específica, no al canal.
- [ ] Actualizar automáticamente el año del aviso de derechos del pie de página.
- [ ] Conservar siempre el aviso de derechos de LuzuTv y el aviso de desarrollo y estudio, también al rediseñar con Impeccable.

## Marquesina horizontal

- [ ] Adaptar el componente existente `src/components/MarquesinaOndemand` y su CSS, sin agregar una biblioteca de carrusel.
- [ ] Crear una ventana con desborde oculto y una pista con dos listas idénticas, con el mismo ancho y separación.
- [ ] Animar la pista hacia la izquierda, de `translateX(0)` a `translateX(-50%)`, de forma lineal e infinita y sin saltos.
- [ ] Asegurar que cada lista cubra el ancho visible, incluso al redimensionar.
- [ ] Ocultar la segunda lista a lectores de pantalla con `aria-hidden="true"`.
- [ ] Agregar un botón que pause y reanude desde la posición actual usando estado de React y `animation-play-state`.
- [ ] Pausar al pasar el mouse en dispositivos que lo admitan.
- [ ] Con movimiento reducido, desactivar la animación, ocultar la lista duplicada y permitir el desplazamiento horizontal de la original.
- [ ] Revisar accesibilidad, diseño responsive y controles, ya que la marquesina aparece varias veces en Home.

Nota: el componente actual usa `react-fast-marquee`; evaluar su retirada si deja de utilizarse en el proyecto.

## Programación de LUZU TV

**Los siguientes datos para diciembre de 2026 son preliminares.** Antes de incorporarlos definitivamente, verificar programas, días, horarios e integrantes con fuentes oficiales. No inventar datos ni enlaces; indicar lo que quede pendiente de confirmación. Los horarios corresponden a Argentina (UTC-3).

### En vivo: datos proporcionados

| Programa | Días | Inicio | Fin | Integrantes de referencia |
| --- | --- | --- | --- | --- |
| LUZU Te Activa | Lunes a viernes | 06:50 | 07:00 | Pendiente de confirmar |
| FM LUZU | Lunes a viernes | 07:00 | 08:00 | Pendiente de confirmar |
| Antes Que Nadie | Lunes a viernes | 08:00 | 10:00 | Diego Leuco, El Trinche, Yoyi Francella y Mica Vázquez |
| Nadie Dice Nada | Lunes a viernes | 10:00 | 12:30 | Nico Occhiato, Flor Jazmín Peña, Momi Giardina, Santi Talledo, Martín Garabal, Ángela Torres y Marcos Giles |
| Un Mediodía Mejor | Lunes a viernes | 12:30 | 13:30 | Pollo Álvarez y Mica Vázquez |
| Patria y Familia | Lunes a viernes | 13:30 | 15:30 | Fede Popgold y elenco |
| Se Fue Larga | Lunes a viernes | 15:30 | 17:30 | Ferbo, Domi Faena, Sofi Calvo, Belu Negri, Lucas Lezin y Teo D'Elía |
| FM LUZU al Atardecer | Lunes a viernes | 17:30 | 18:30 | Cris Vanadía |
| La Novela | Lunes y miércoles | 18:30 | 20:00 | Carina Zampini y elenco |
| Los del Fondo | Martes | 18:30 | 20:00 | Pendiente de confirmar |
| Los No Talentos | Jueves | 18:30 | 19:30 | Tati Roust y productores de LUZU |
| Un Sábado Mejor | Sábado | 09:00 | 11:00 | Pollo Álvarez y Tati Roust |
| PLP | Sábado | 11:00 | 13:00 | Flor Jazmín Peña, La Joaqui y Anita Espósito |
| Tarde de Amigos | Sábado | 13:00 | 14:00 | Nico Occhiato e invitados |

### On Demand: datos proporcionados

| Programa | Integrantes de referencia | Categoría |
| --- | --- | --- |
| Flasheando Secuencia | Nachito Saralegui y Fran Gómez | Humor y entretenimiento |
| Algo de Música | Karina La Princesita | Música y entrevistas |
| Edición Especial | Martín Garabal y elenco | Humor y sketches |
| LUZU Kids | Pendiente de confirmar | Entretenimiento infantil |

Los contenidos On Demand no deben depender de un horario de transmisión en vivo.

### Verificación pendiente

- [ ] Contrastar los datos con [el sitio oficial de LUZU](https://luzutv.com.ar/), [Instagram](https://www.instagram.com/luzutv/) y [YouTube](https://www.youtube.com/@luzutv).
- [ ] Confirmar especialmente Tarde de Amigos y la vigencia de los integrantes y horarios.
- [ ] Resolver la diferencia de la franja de 12:30: el sitio oficial consultado mostraba El Show del Verano, mientras que una [publicación oficial de YouTube](https://www.youtube.com/watch?v=BMzWdV0rO_8) anunciaba Un Mediodía Mejor en ese horario. Confirmar su vigencia para diciembre de 2026.
- [ ] Revisar imágenes y enlaces oficiales disponibles y la autorización para usar las imágenes, incluidas las ya guardadas en el repositorio.
- [ ] Registrar como pendiente cualquier información que no pueda verificarse.

### Perfiles de Instagram aportados por el usuario

Enlaces recopilados manualmente, pendientes de verificar. Usarlos como referencia para nombres, integrantes, días, horarios e identidad visual; no asumir que un perfil confirma datos que no publica. FM LUZU y FM LUZU al Atardecer comparten cuenta.

| Programa | Perfil proporcionado |
| --- | --- |
| LUZU Te Activa | https://www.instagram.com/luzuteactiva/ |
| FM LUZU | https://www.instagram.com/fmluzu_/ |
| Antes Que Nadie | https://www.instagram.com/antesquenadie__/ |
| Nadie Dice Nada | https://www.instagram.com/nadiedicenada/ |
| Un Mediodía Mejor | https://www.instagram.com/unmediodiamejor/ |
| Patria y Familia | https://www.instagram.com/patriayfamilia_/ |
| Se Fue Larga | https://www.instagram.com/sefuelarga/ |
| FM LUZU al Atardecer | https://www.instagram.com/fmluzu_/ |
| La Novela | https://www.instagram.com/lanovela__/ |
| Los del Fondo | https://www.instagram.com/losdelfondoluzu/ |
| Los No Talentos | https://www.instagram.com/losnotalentos/ |
| Un Sábado Mejor | https://www.instagram.com/unsabadomejor/ |
| PLP | https://www.instagram.com/lacmdeplp/ |
| Tarde de Amigos | https://www.instagram.com/tardedeamigosbot/ |
| Flasheando Secuencia | https://www.instagram.com/flashandosecuencia__/ |
| Algo de Música | https://www.instagram.com/algodemusica__/ |
| Edición Especial | https://www.instagram.com/edicionespecial__/ |
| LUZU Kids | https://www.instagram.com/luzu.kids/ |
| Cuenta principal de LUZU | https://www.instagram.com/luzutv/ |

- [ ] Verificar que cada cuenta corresponda al programa; registrar por separado lo que no se pueda comprobar.
- [ ] Incorporar los enlaces exactamente como fueron proporcionados a los datos de cada programa, tras la aprobación de la implementación.
- [ ] Agregar a las tarjetas un enlace accesible con ícono de Instagram que abra el perfil en otra pestaña, sin anidar enlaces.
- [ ] Comparar especialmente los perfiles de PLP y LUZU Kids con los enlaces distintos que figuran en los datos actuales.

### Implementación propuesta

- [ ] Centralizar los datos de programas para evitar duplicación entre `src/data/programacionResumen.js` y `src/data/programasGaleria.js`.
- [ ] Reutilizar los componentes existentes y adaptar sus consultas a la fuente central.
- [ ] Separar visualmente los programas en vivo de los contenidos On Demand.
- [ ] Permitir consultar por día y ordenar los programas cronológicamente.
- [ ] Identificar el programa previsto en el momento actual y mostrar el próximo con su horario, incluyendo días sin programación.
- [ ] Usar `America/Argentina/Buenos_Aires` independientemente de la ubicación del visitante.
- [ ] Distinguir un programa previsto por horario de una transmisión efectivamente activa; el horario por sí solo no confirma que esté en vivo.
- [ ] Incluir nombre, integrantes, días, inicio, fin, tipo, imagen representativa y enlaces oficiales cuando estén disponibles y autorizados.
- [ ] Comprobar diseño responsive y accesibilidad.

La implementación actual calcula el estado mediante `src/utils/estaEnVivo.js`; la sección de próximos programas del detalle necesita contemplar el día y la hora reales.

## Noticias de Resumido en «Recientes»

Esta sección se verá más adelante. La idea es mostrar noticias generales de [Resumido](https://resumido.info/); también se considera usar videos oficiales relacionados como alternativa.

- [ ] Definir si se mostrarán últimas notas o una selección variada.
- [ ] Investigar si existe una API o RSS oficial, sus condiciones de uso y si permite consultas desde el navegador. En la revisión inicial no se confirmó que exista uno público.
- [ ] Evaluar como primera opción una selección manual de títulos y enlaces en un archivo del proyecto.
- [ ] Revisar permisos y condiciones antes de reproducir títulos, fragmentos, imágenes o notas. Enlazar a las publicaciones originales.
- [ ] Si se considera extracción automática del sitio, revisar condiciones, mantenimiento y necesidad de un servicio externo o proceso de actualización para GitHub Pages.
- [ ] Reemplazar las tarjetas de ejemplo de «Recientes» cuando se acuerde una fuente y su forma de actualización.
- [ ] Evaluar videos del canal oficial de Resumido: selección manual, lista de reproducción oficial o últimos videos mediante YouTube Data API. Comprobar que permitan inserción, las condiciones de uso y que sean adecuados para noticias generales.
- [ ] Si se automatiza con YouTube Data API, revisar configuración, clave, cuotas y qué mostrar cuando falle la consulta.
