# Versión 2: plan y checklist

Este archivo reúne las ideas, los datos proporcionados y las tareas pendientes de la versión 2. Marcar una casilla cuando el trabajo esté terminado y comprobado.

Usar este archivo como checklist de tareas pendientes. A medida que se completen cambios, registrarlos en `CHANGELOG.md` como historial de lo realizado; crearlo cuando se registre el primer cambio de la aplicación.

## Orden de trabajo

1. Conectar los datos de la versión 2 a los componentes, paso a paso.
2. Revisar y completar la programación a partir de lo que ya funciona y de los nuevos datos.
3. Definir la sección «Recientes» antes de trabajar con Impeccable.
4. Revisar el rediseño y la tarjeta de detalle con Impeccable. Tener en cuenta también la adaptación de la marquesina horizontal y sus requisitos de funcionamiento y accesibilidad indicados abajo.
5. Revisar imágenes y funcionamiento; actualizar y comprobar las traducciones si se agregan o cambian textos.

### Estructura de datos acordada y transición

Mantener tres fuentes según el tipo de información:

- `src/data/programas-v2.js`: fuente central de datos de programas, incluidos horarios, imágenes, Instagram e IDs de integrantes, con el equipo calculado.
- `src/data/integrantes-v2.js`: datos de cada persona, compartidos entre los programas en los que participa.
- `src/data/redesSociales.js`: redes generales del canal usadas por los componentes; el Instagram de cada programa queda en sus datos.

Los textos traducibles se mantienen en los archivos de idiomas cuando corresponda; los estilos y comportamientos visuales pertenecen a los componentes y sus CSS.

Conectar primero `ProgramacionResumen` y luego la galería y el detalle, un componente a la vez. Antes de retirar `programacionResumen.js` o `programasGaleria.js`, revisar y conservar la información necesaria que aún no esté en la nueva estructura, y comprobar que ningún componente dependa de ellos. Mantener los archivos anteriores durante la transición. Continuar paso a paso: el usuario implementa y el asistente explica y revisa, salvo que el usuario solicite cambios directos.

## Criterios del proyecto

- [ ] Mantener React, Vite, JavaScript y CSS común. No incorporar Next.js, TypeScript ni Tailwind.
- [ ] Reutilizar y adaptar los componentes, estilos y recursos existentes; evitar cambios ajenos a cada tarea.
- [ ] Desarrollar la versión 2 en su rama; conservar la versión de `main` como la versión visible hasta terminar la nueva y contar con autorización para publicarla.
- [ ] Revisar y aprobar la propuesta de cada cambio antes de implementarlo.
- [ ] No instalar dependencias innecesarias ni hacer commits, push o despliegues sin autorización.

## Idiomas y diseño

- [x] Incorporar idiomas con i18next: español, inglés y portugués, con selector y actualización del idioma del documento.
- [x] Implementar el guardado de la preferencia de idioma para futuras visitas: los tres botones guardan la clave `idioma` en `localStorage` y la configuración la lee al iniciar, usando español si no hay una elección guardada.
- [x] Comprobar en el navegador que la preferencia se conserve al recargar y al volver a visitar el sitio en los tres idiomas, según lo confirmado por el usuario.
- [x] Revisar los idiomas existentes, según lo confirmado por el usuario.
- [ ] Si se agregan o cambian textos, actualizar y comprobar las traducciones correspondientes en los tres idiomas, incluidos los textos nuevos en imágenes o videos cuando corresponda.
- [ ] Preparar, revisar y aplicar el rediseño acordado con Impeccable.

## Contacto de WhatsApp

- [x] Número confirmado por el usuario: **11 5474 0668** (Argentina).
- [x] Revisar y actualizar el contacto del proyecto donde corresponda.

## Redes oficiales y pie de página

Enlaces proporcionados por el usuario para el canal:

- YouTube: https://www.youtube.com/@luzutv
- Twitch: https://www.twitch.tv/luzu_tv
- Spotify: https://open.spotify.com/user/g3v5ig2ziph2z2oyo6facnx1j
- Instagram: https://www.instagram.com/luzutv/
- TikTok: https://www.tiktok.com/@luzutvok?_r=1&_t=ZS-94bQ1baySF3

- [x] Revisar los enlaces de redes del sitio y usar las direcciones proporcionadas donde corresponda. El enlace de YouTube en `src/data/redesSociales.js` apunta al canal.
- [x] Actualizar automáticamente el año del aviso de derechos del pie de página.
- [ ] Conservar siempre el aviso de derechos de LuzuTv y el aviso de desarrollo y estudio, también al rediseñar con Impeccable.

## Marquesina horizontal

**Para la etapa de Impeccable:** tener presente esta adaptación al preparar y revisar el rediseño; no abordarla como una tarea separada anterior a esa etapa.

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

Los datos de programas, días, horarios, integrantes y enlaces proporcionados en este documento fueron confirmados por el usuario para la versión 2. Respetar los datos indicados y no inventar los que figuran como pendientes. Los horarios corresponden a Argentina (UTC-3).

### En vivo: datos proporcionados

| Programa | Días | Inicio | Fin | Integrantes de referencia |
| --- | --- | --- | --- | --- |
| LUZU Te Activa | Lunes a viernes | 06:50 | 07:00 | Lucas Ortega |
| FM LUZU | Lunes a viernes | 07:00 | 08:00 | Cris Vanadía |
| Antes Que Nadie | Lunes a viernes | 08:00 | 10:00 | Diego Leuco, El Trinche, Yoyi Francella y Mica Vázquez |
| Nadie Dice Nada | Lunes a viernes | 10:00 | 12:30 | Nico Occhiato, Flor Jazmín Peña, Momi Giardina, Santi Talledo, Martín Garabal, Ángela Torres y Marcos Giles |
| Un Mediodía Mejor | Lunes a viernes | 12:30 | 13:30 | Pollo Álvarez y Mica Vázquez |
| Patria y Familia | Lunes a viernes | 13:30 | 15:30 | Fede Popgold y elenco |
| Se Fue Larga | Lunes a viernes | 15:30 | 17:30 | Ferbo, Domi Faena, Belu Negri, Lucas Lezin y Teo D'Elía |
| FM LUZU (tarde) | Lunes a viernes | 17:30 | 18:30 | Cris Vanadía |
| La Novela | Lunes y miércoles | 18:30 | 20:00 | Carina Zampini y elenco |
| Los del Fondo | Martes | 18:30 | 20:00 | Pollo Álvarez y El Purre |
| Los No Talentos | Jueves | 18:30 | 19:30 | Tati Roust y productores de LUZU |
| Un Sábado Mejor | Sábado | 09:00 | 11:00 | Pollo Álvarez y Tati Roust |
| PLP | Sábado | 11:00 | 13:00 | Flor Jazmín Peña, La Joaqui y Anita Espósito |
| Tarde de Amigos | Sábado | 13:00 | 14:00 | Luana Anichini (La Gurisa), Evitta Luna, Teo Podolsky y Juan Cottet |

### On Demand: datos proporcionados

| Programa | Integrantes de referencia | Categoría |
| --- | --- | --- |
| Flasheando Secuencia | Nachito Saralegui y Fran Gomes | Humor y entretenimiento |
| Algo de Música | Karina La Princesita | Música y entrevistas |
| Edición Especial | Martín Garabal y elenco | Humor y sketches |
| LUZU Kids | Nico Occhiato | Entretenimiento infantil |

Los contenidos On Demand no deben depender de un horario de transmisión en vivo.

El usuario confirmó como completos los integrantes cargados de Patria y Familia, La Novela, Los No Talentos y Edición Especial. También confirmó los nombres Fede Barriero, Franco Gomes, Martín Dardik y Luana Anichini Calderón, y que ambas emisiones de FM LUZU usan ese mismo nombre visible. Para las fotos individuales se utilizarán las imágenes con fondo; no se esperan versiones sin fondo.

### Información y permisos pendientes

- [x] Tarde de Amigos: el usuario confirmó el horario y los integrantes indicados arriba.
- [x] Franja de 12:30: usar Un Mediodía Mejor, según los datos confirmados por el usuario.
- [ ] Revisar imágenes y enlaces oficiales disponibles y la autorización para usar las imágenes, incluidas las ya guardadas en el repositorio.
- [ ] Registrar como pendiente cualquier información que no pueda verificarse.

### Perfiles de Instagram aportados por el usuario

Enlaces proporcionados y confirmados por el usuario para incorporarlos al proyecto. FM LUZU y FM LUZU al Atardecer comparten cuenta.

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

- [x] Incorporar los enlaces proporcionados a los datos v2 de cada programa; falta conectarlos y comprobarlos en las pantallas.
- [ ] Agregar a las tarjetas un enlace accesible con ícono de Instagram que abra el perfil en otra pestaña, sin anidar enlaces.
- [ ] Comparar especialmente los perfiles de PLP y LUZU Kids con los enlaces distintos que figuran en los datos actuales.

### Implementación propuesta

- [x] Diferenciar los archivos nuevos como `src/data/programas-v2.js` y `src/data/integrantes-v2.js`.
- [x] Reemplazar los objetos de integrantes repetidos dentro de los 18 programas por listas de IDs presentes en `integrantes-v2.js`.
- [x] Implementar `obtenerIntegrante(id)` con `.find()` y `obtenerEquipo(programa)` con `.map()` para recuperar los datos completos de cada persona.
- [x] Preparar la exportación de programas con sus propiedades originales y una propiedad `equipo` calculada a partir de sus IDs.
- [x] Conectar `ProgramacionResumen` a los datos v2 y adaptar integrantes, imágenes, días, horarios, descripciones y colores por slug.
- [ ] Comprobar en navegador los 18 paneles del resumen, los tres idiomas, las imágenes ausentes y el diseño responsive.
- [x] Conectar la galería y el detalle a los datos v2 (18 de diciembre de 2026).
- [ ] Comprobar en navegador sus enlaces, incluidos los slug nuevos, los tres idiomas, imágenes y diseño responsive.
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

Ya existen días y horarios visibles, etiquetas On Demand y un cálculo con la zona horaria de Buenos Aires. Al conectar los datos v2, revisar y adaptar lo existente antes de completar lo pendiente. La tarjeta de detalle se revisará más adelante con Impeccable.

### Punto de continuación — 18 de diciembre de 2026

Los datos de la versión 2 relacionan programas e integrantes por ID y preparan el equipo completo al exportarlos. `ProgramacionResumen` ya consume `programas-v2.js`, con colores por slug y textos para días individuales en los tres idiomas. Están cargadas las imágenes de Un Mediodía Mejor y Tarde de Amigos. El lint pasó; queda comprobar visualmente el resumen, incluidos los textos nuevos, las imágenes faltantes y los enlaces.

La galería y la página de detalle ya consumen `programas-v2.js`. Se adaptaron imágenes mediante `rutaAsset`, días, horas, etiquetas On Demand, Instagram y descripciones traducidas. El detalle usa el equipo calculado, fotos con fondo e IDs de integrantes; ya no muestra personas de ejemplo. Los roles solo se muestran si existen, pero aún falta recuperar los roles de los datos anteriores y definirlos por participación en cada programa. Conservar los archivos antiguos como referencia hasta revisar la información y sus usos.

El usuario confirmó que se acomodó la visualización de las dos emisiones de FM LUZU tras la recarga. Ambas comparten conductor y nombre, con distintos horarios y recursos gráficos. Queda la revisión visual completa de la galería y el detalle en celular, escritorio y los tres idiomas.

`estaEnVivo.js` ya utiliza `dias`, `inicio` y `fin`, con horas separadas por dos puntos y zona horaria argentina. Se retiraron `DIAS_SEMANA`, `parsearDias()` y `parsearRangoHorario()`. Pasaron seis comprobaciones con fechas concretas y el lint final. El build pasó durante la migración de la galería; repetirlo después de completar el detalle. El cálculo actual está comprobado para las emisiones diurnas cargadas; si se incorporan emisiones que crucen medianoche, revisar también el día de inicio.

**Retomar exactamente aquí:** cambiar la etiqueta del detalle de «Vivo» a «En horario», agregando una clave nueva y su traducción en español, inglés y portugués, porque el horario no confirma una transmisión activa. Todavía no se hizo ese cambio. Después corregir «Próximos programas» para usar el día y la hora reales de Argentina, contemplar días sin programación y mostrar el próximo horario. Actualmente filtra programas en vivo de v2, pero los selecciona por posición en la lista respecto del programa abierto.

Siguen pendientes definir «Recientes» (continúa con ejemplos), recuperar roles, revisar enlaces de Instagram en tarjetas y realizar el rediseño con Impeccable, incluida la marquesina y su accesibilidad. No se hicieron commits, push ni despliegues en esta sesión.

Se trabajó paso a paso sobre parámetros, argumentos, `return`, `.find()`, `.map()` y la exportación con `...programa`. Continuar con explicaciones y ejercicios pequeños: el usuario implementa y el asistente revisa directamente los archivos; dar soluciones completas o realizar cambios cuando el usuario lo solicite.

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
