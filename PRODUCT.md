# Contexto del producto

<!-- impeccable:product-schema 1 -->

## Platform

web

## Usuarios y propósito

Personas interesadas en Luzu TV que quieren ver la transmisión en vivo, explorar los programas, consultar días y horarios y entrar al detalle de un programa que les interese.

Es un proyecto de desarrollo y estudio, sin fines de lucro y no oficial. Conservar esa aclaración y los avisos de derechos de Luzu TV.

## Experiencia confirmada por el usuario

- Conservar el reproductor en vivo en la parte superior del inicio.
- La grilla de programas es el contenido principal para explorar la oferta. Mostrar todos los programas al entrar y permitir filtrarlos por día, conservando la opción On-demand existente.
- Cada tarjeta permite entrar al detalle de su programa.
- Acompañar la grilla con dos videos de YouTube debajo, según la propuesta de inicio aprobada. La selección definitiva queda por definir; todavía no está implementado en el inicio.

## Capacidades y restricciones

- Tamaños acordados el 26 de diciembre de 2026 para inicio y detalle: mobile first, estilos base para menos de 768px; tablet desde `min-width: 768px`; escritorio desde `min-width: 1025px`. Mantener estos puntos de corte en el trabajo siguiente. Adaptar cada composición al espacio disponible y a las referencias aprobadas, sin asumir que todas las secciones deben conservar columnas de escritorio en tablet. Header y footer ya usan fila desde tablet; En vivo flotante solo en móvil, pues desde tablet está visible en el header.

- Mantener React, Vite, JavaScript y CSS común. No incorporar Next.js, TypeScript ni Tailwind ni dependencias innecesarias.
- Conservar la programación, los datos reales de programas e integrantes, los enlaces y las funciones existentes durante el rediseño.
- Mantener español, inglés y portugués, con la preferencia de idioma guardada. Actualizar las traducciones cuando cambien textos.
- Los videos del detalle se consultan mediante una función de Supabase con respaldo JSON local. Las claves privadas no deben exponerse al navegador.
- Mantener el uso gratuito de servicios, sin activar facturación ni pruebas pagas.
- Revisar la experiencia en computadora y celular.

## Identidad y referencias

### Propuesta y tarjeta aprobadas

El usuario aprobó definitivamente la vista completa derivada de la primera propuesta A, con los ajustes posteriores, el 23 de diciembre de 2026. Referencia visual guardada en `.impeccable/mocks/approved/inicio-aprobado.png`. Preservar su encabezado, franja de Resumido, vivo, gráfica, tira de programas, filtros, paleta, composición y pie. No usar las propuestas posteriores rechazadas como base ni recrear la identidad de los logos. La imagen muestra solo una parte del catálogo; implementar todos los programas y sus datos reales.

En «Lo último de LUZU», mantener dos tarjetas una al lado de la otra en escritorio: miniatura de video arriba, título real debajo y enlace «Ver en YouTube» debajo del título. Apilarlas en celular. Los marcadores «Días del programa», «Horario del programa» y «Video reciente de LUZU» de la imagen no son contenido aprobado para producción: reemplazarlos por los datos reales correspondientes.

El usuario eligió la propuesta A: grilla amplia de programas y videos recientes debajo, conservando el vivo arriba y la identidad clara de su referencia.

Tarjetas compactas con imagen arriba y franja blanca inferior. En la franja, nombre del programa a la izquierda, días y horario debajo del nombre, y «Ver programa →» a la derecha. Esa información permanece visible en ambos estados. Toda la tarjeta abre el detalle.

En reposo, el borde es `#FD8088`. Con hover, pasa a `#29D1C5` y aparecen únicamente el elenco y el degradado oscuro sobre la imagen. Mantener posición y tamaño del logo, dimensiones de la tarjeta, franja inferior y sombra exterior sin cambios. No elevar, ampliar ni desplazar la tarjeta. Usar los recursos originales del proyecto, no los logos ni las personas recreadas en las imágenes de propuesta.

Actualización confirmada por el usuario: conservar aproximadamente el estilo de la interfaz existente y de la captura compartida, con fondos claros y colores alegres. Rechazó la primera propuesta de fondo oscuro por apagar el diseño. La base oscura de VERSION-2.md era una propuesta del asistente y queda descartada para el contenido principal. Conservar como referencia las tarjetas pastel con logos, los motivos musicales y círculos, las marquesinas y la franja superior de Resumido. El encabezado y pie oscuros de la referencia pueden mantenerse. Las nuevas propuestas deben refinar esa identidad, no sustituirla por una plataforma oscura.

Conservar el nombre Luzu TV y los logos y recursos propios de los programas. Las referencias de color aportadas por el usuario están guardadas en VERSION-2.md, distinguidas de las propuestas del asistente. El verde #C6FF00 corresponde a Resumido y queda reservado para esa sección.

La combinación Barlow Condensed para títulos y Outfit para textos es una propuesta pendiente de comparar y aprobar, no una decisión definitiva. Outfit es la fuente principal definida actualmente en el código.

### Detalle de programa aprobado

Referencia aprobada por el usuario: `.impeccable/mocks/approved/detalle-aprobado.png`. Usar este diseño para los distintos programas, con sus recursos, integrantes y datos reales; Antes Que Nadie es el ejemplo de la imagen, no una plantilla de contenido para todos.

- Encabezado y pie coherentes con el inicio, fondo claro y motivos musicales. Botón compacto «Volver a programas» con texto oscuro y borde coral.
- Banner pastel: elenco a la derecha; a la izquierda, logo centrado, días y horario juntos en una cápsula compacta con borde turquesa y botones de Instagram, YouTube y Twitch debajo, según los enlaces disponibles. Los programas On-demand conservan su etiqueta en lugar de inventar días u horarios.
- Debajo del banner, dos columnas en escritorio. Izquierda: bloque rosa suave con nombre y descripción debajo, equipo compacto con fotos circulares, nombres y roles reales, y próximos cuatro programas en una grilla de dos por dos.
- Derecha: columna celeste de tres videos recientes de LUZU apilados, alineada desde el inicio del bloque de descripción. En cada tarjeta, miniatura arriba, título real debajo y enlace a YouTube. Son videos del canal, no necesariamente del programa seleccionado.
- La cantidad de videos del detalle pasa de dos actuales a tres al implementar este diseño; conservar la consulta de Supabase y el respaldo local. El inicio mantiene dos videos.
- Mantener el cálculo real de próximos programas y sus días y horarios. Los marcadores y los retratos recreados de la imagen se reemplazan por los datos y las imágenes originales del proyecto.
- Adaptación móvil pendiente de revisión al implementar; conservar contenido y legibilidad, sin forzar dos columnas en pantallas estrechas.

## Forma de trabajo

Estado al 26 de diciembre de 2026: el usuario dio por terminados header y footer. Continuar con el contenido del inicio. Decisión posterior que prevalece sobre las imágenes: el aviso de desarrollo permanece fijo y superpuesto al pie de la pantalla. Redes del header blancas con sombra negra en ambos tamaños. Separadores entre grupos del header solo en escritorio; footer sin barra lateral, con redes circulares centradas en móvil y menor separación en escritorio. Shop permanece en el header.

Detalle móvil seleccionado y guardado el 26 de diciembre de 2026: `referencias-diseno/detalle-mobile.png`. Orden: header cerrado y volver; presentación rosa con logo, horario, redes y elenco apilados; nombre y descripción; equipo compacto en grilla de dos columnas; cuatro próximos programas en dos columnas; tres videos recientes apilados; footer aprobado con redes circulares. Botón En vivo flotante. La imagen representa tres tramos consecutivos del mismo scroll; no tres pantallas independientes. Sustituir las recreaciones y marcadores por recursos y datos reales.

Menú y footer móviles aprobados el 26 de diciembre de 2026: `referencias-diseno/menu-footer-mobile.png`. Menú desplegado con logo, cierre, En vivo, selector ES/EN/PT, siete redes circulares de color y Shop. Footer con logo blanco, siete redes circulares grises y avisos dentro del flujo normal. No usar iconos cuadrados ni agregar enlace Programas al encabezado. Usar los logos e imagen de Shop originales. Esta aprobación reemplaza las propuestas móviles anteriores de esos bloques.

Actualización del 26 de diciembre de 2026: antes de continuar implementando, definir todas las previews móviles de inicio, menú y detalle. Después retomar primero header y footer, y luego el contenido. El encabezado conserva Shop y no lleva enlace «Programas».

Referencia del inicio móvil: `referencias-diseno/inicio-mobile.png`, organizada en tres tramos consecutivos del mismo scroll. Quitar la tira horizontal de logos solo en celular; reemplazar los botones de días por un selector nativo con Todos, lunes a sábado y On-demand. Mantener el catálogo completo en dos columnas y los dos videos apilados debajo. «En vivo» es un botón flotante rojo abajo a la derecha, con texto y punto blancos, no un título encima del reproductor. Evitar que el flotante oculte datos o controles. Menú abierto y detalle móvil siguen pendientes de definición; no aprobar por extensión los detalles recreados por la generación de imágenes.

- Explicar y guiar paso a paso: el usuario está aprendiendo a usar Impeccable.
- Revisar las propuestas antes de implementar cambios de interfaz. El usuario implementa con acompañamiento, salvo que pida cambios directos.
- Desarrollar el rediseño en redisenio-impeccable, partiendo de version-2; conservar el estado de version-2.
- No hacer commits, push, fusiones ni publicaciones sin autorización. La aplicación v2 no está publicada.
- El reloj de videos de main sigue usando el script de version-2; no cambiar ese vínculo como parte del rediseño.

## Evidencia disponible

- VERSION-2.md: decisiones, restricciones, paleta y pendientes.
- CHANGELOG.md: historial de trabajo y comprobaciones previas.
- src/data/: programas, integrantes y redes.
- src/i18n/locales/: textos en los tres idiomas.
- public/: imágenes, logos y respaldo de videos.
- src/pages/Home/ y src/pages/ProgramaDetalle/: implementación existente a revisar.
