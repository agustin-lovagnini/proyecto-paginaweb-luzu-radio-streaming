# Versión 2: plan y checklist

## Continuación vigente — 31 de diciembre de 2026

Esta sección prevalece sobre los registros anteriores, que se conservan como historial. El usuario pidió dejar registrado lo hecho para continuar mañana. Mantener el diseño aprobado y trabajar las correcciones junto al usuario, explicando los cambios cuando quiera aprender; no hacer commit, push, fusión ni publicación sin su autorización.

### Trabajo y decisiones de hoy

- Se sustituyeron las imágenes de elenco por las proporcionadas. Se convirtieron 16 PNG a WebP con calidad alta y transparencia para mantener el formato de los archivos existentes; se informó al usuario. Tarde de Amigos se reemplazó después por el WebP que él entregó, de aproximadamente 121 KB.
- Limpieza de imágenes y datos sin uso: se retiraron los recursos antiguos de programas y los hero anteriores; las imágenes actuales se movieron a `public/img/programas` y `public/img/integrantes`, se quitó `-v2` de sus nombres y se eliminaron las carpetas vacías `public/v2` y `sin-fondo`. Los datos actuales están en `src/data/data-programas.js` y `src/data/data-integrantes.js`.
- En la tira de programación, el ancho de los elencos quedó en **35 %**, por pedido del usuario; se mantienen a la derecha. En el detalle, FM Luzu al Atardecer usa en el hero la imagen de FM Luzu mediante `imagenes.elencoHero`, sin sustituir su imagen de elenco en los demás usos.
- En tablet, hasta 1024 px, el header usa menú hamburguesa, la galería usa el selector de móvil y el detalle mantiene la disposición móvil. Desde 1025 px se usa la disposición de escritorio. En el hero de tablet se separó más la línea divisoria del logo y del horario. En Próximos programas, el borde cambia a turquesa al pasar el cursor, enfocar o pulsar.
- En Shop, el efecto de aumento se aplica a la imagen y no al enlace completo, para que el separador no se agrande. El título de Resumido queda en una línea con letra adaptable; en pantallas de hasta 360 px se ocultan las dos «R» para evitar desborde. El usuario quería que desaparecieran a 320 px; se conserva el límite de 360 px para proteger también los anchos cercanos.
- En inicio y detalle, el fondo decorativo ahora usa una primera copia sin degradado blanco en su comienzo y conserva el desvanecido en las uniones siguientes. **Falta comprobar visualmente el resultado de este último cambio.** La imagen móvil/tablet mide 390 × 2375 px: `608.974359vw` conserva aproximadamente esa proporción cuando el ancho coincide con el viewport. El valor de escritorio `56.25vw` corresponde a una imagen 16:9.
- Se revisó el reloj de videos en GitHub Actions: la captura mostraba ejecuciones programadas exitosas y los registros de la ejecución #18 informaban actualización de videos y de Supabase. La retención está configurada en siete días. El usuario decidió dejar el horario y la marquesina como están; no reabrirlos sin pedido.
- Impeccable audit se guardó en `.impeccable/audit/2026-12-31T04-05-08Z__project.md`; es anterior a algunas correcciones posteriores. La puntuación es orientativa. El desborde de Resumido a 320 px se corrigió luego; el título sigue siendo pequeño en anchos estrechos y el usuario aún no eligió una alternativa.

### Comprobaciones y pendientes

- Pasaron `npm run build`, `npx eslint src` y `git diff --check` después del cambio de fondo. Antes se comprobaron en Chrome el inicio y detalles en tamaños móviles, tablet y escritorio, la apertura del menú y el selector en tablet; no considerar eso una revisión visual exhaustiva de los 18 programas después de los últimos cambios.
- Revisar visualmente el nuevo fondo al inicio y en las uniones, los elencos de la tira al 35 %, y los detalles en móvil, tablet y escritorio. Comprobar especialmente textos, horarios, filtros, enlaces, idiomas y foco con teclado.
- Revisar si el respaldo local de videos queda desactualizado: el workflow escribe el JSON en el runner, pero no publica ese cambio. Comprobar el comportamiento ante una falla de Supabase y localizar una copia mantenible de la Edge Function.
- Antes de publicar, confirmar datos, enlaces y permisos de imágenes. El reloj de `main` sigue usando el script de la rama `version-2`; antes de borrar esa rama hay que ajustarlo y probarlo.
- Rama actual `redisenio-impeccable`; hay muchos cambios locales sin commit, incluidas las imágenes movidas/renombradas y archivos de documentación. No se guardaron en Git ni se subieron: pedir autorización antes de hacerlo.

## Continuación vigente — cierre del rediseño, 30 de diciembre de 2026

**El usuario dio por terminado el trabajo de diseño con Impeccable.** No reabrir el rediseño como tarea pendiente salvo que lo solicite. Los registros anteriores se conservan como historial y pueden tener datos superados. La versión 2 todavía requiere las comprobaciones funcionales y decisiones siguientes antes de considerarla lista para publicar.

### Estado actual

- Inicio y detalle adaptados en celular y escritorio según las decisiones del usuario; el detalle reutiliza el fondo decorativo del inicio. En celular el hero muestra logo y horario, sin elenco; las redes están bajo la descripción. En escritorio, logo y horario están agrupados a la izquierda y el elenco abajo a la derecha; las redes también están en la descripción.
- Cada programa tiene `colorFondo` aproximado a la imagen de su tarjeta; se usa para el detalle y para la tira del resumen, con tonos más intensos en esta última. Se conservó `color` para no cambiar otros usos.
- «Integrantes» tiene fondo redondeado, roles coral y centra a la persona si solo hay una. «Próximos programas» tiene fondo celeste fijo, título a la izquierda, barra turquesa y horarios que no se parten. Logos de la grilla y próximos ampliados; resumen con logos adaptados al hover.
- Inicio y detalle de escritorio compactados; tamaños de texto adaptados. La grilla del inicio conserva tres columnas en escritorio. El texto de Resumido y los horarios del inicio se hicieron más legibles.
- Build de producción, ESLint de `src` y `git diff --check` pasaron al registrar este cierre. No se hizo una revisión automatizada de navegador de los últimos cambios. Impeccable y sus previews se usaron con el usuario; el motor 0.1.55 se instaló en esta computadora. No interpretar esto como una aprobación automatizada de todo el sitio.
- Rama `redisenio-impeccable`, último commit `ae7191a`. Hay cambios locales sin commit, incluidos archivos de la interfaz, datos, traducciones y documentación; `.impeccable/build/` aparece sin seguimiento. No hacer commit, push, fusión ni publicación sin autorización del usuario.

### Pendientes para cerrar la versión 2

1. Revisar funcionalmente inicio y los 18 detalles en móvil, tablet y escritorio: logos y elencos, textos y horarios completos, tarjetas y enlaces, foco con teclado, filtros y On Demand, y los idiomas español, inglés y portugués. El usuario ya dio por cerrado el trabajo de diseño; tratar hallazgos como correcciones puntuales.
2. Revisar accesibilidad de las marquesinas, incluido movimiento reducido y posibilidad de pausar cuando corresponda; comprobar también contraste y legibilidad del texto coral de los roles sobre fondos claros.
3. La captura compartida por el usuario el 30 de diciembre de 2026 muestra varias ejecuciones programadas (Scheduled) exitosas del reloj de videos en `main`. La captura no muestra los registros ni confirma que se hayan cumplido todos los horarios previstos. Verificar el resultado de actualización, los videos en inicio y detalle y el respaldo local ante falla de Supabase. Revisar si existe una copia mantenible del código de la Edge Function: la nota previa indica que solo estaba en el panel.
4. Comprobar datos, imágenes y enlaces oficiales disponibles, así como permisos de uso antes de publicar. Registrar los datos no verificados sin inventarlos. Confirmar si la separación visual adicional de On Demand sigue siendo deseada: ya existen su etiqueta y filtro y hay una nota antigua pendiente.
5. Guardar el trabajo en Git y subirlo cuando el usuario lo autorice; decidir juntos la integración y publicación. No fusionar ni publicar automáticamente. El reloj en `main` sigue apuntando a `version-2`: antes de borrar esa rama, actualizar el reloj para usar el script integrado en `main` y probarlo.

## Continuación vigente — 30 de diciembre de 2026

**Actualización al cierre: retomar la revisión visual de ProgramaDetalle.** Este bloque prevalece sobre el registro anterior de esta misma fecha, que se conserva abajo como historial. Inicio, header y footer siguen aprobados; el detalle aún no está confirmado como terminado.

### Avances de esta sesión

- Agregada la propiedad `color` a los 18 programas de `src/data/programas-v2.js`, con los valores que antes estaban en el mapa `coloresProgramas`. `ProgramacionResumen.jsx` ahora usa `programa.color` y ya no conserva ese mapa duplicado.
- El `main` del detalle recibe la variable CSS `--programa-color` únicamente cuando se encuentra el programa. El estado de programa inexistente no intenta acceder a `programa.color`. El banner toma ese color; la presentación usa `color-mix` con 20 % de color y 80 % de blanco.
- El botón de volver pasó a ser `Link to="/"`, con flecha y texto, visible en todos los tamaños y dentro del flujo, sin posición fija. Alineado con el borde del banner usando `margin-left: max(16px, calc((100% - 1440px) / 2))`. Traducciones actualizadas: «Volver a programas», «Back to shows» y «Voltar aos programas». Retirados `useNavigate` y `navegar(-1)`.
- Logo desde tablet con ancho `min(100%, 340px)` y altura máxima de 280px, evitando la reducción brusca anterior. El cartel «EN HORARIO» conserva su pulso CSS de 1,6 segundos, escala de 1 a 1,06 y desactivación mediante `prefers-reduced-motion`; se explicó su funcionamiento sin cambiarlo.
- Cuerpo alineado con el banner: máximo de 1440px y 16px laterales mínimos. Padding móvil `24px 0 48px` y escritorio `32px 0 64px`; separación del contenido principal de 32px.
- Equipo en dos columnas móviles y adaptable desde tablet; avatares circulares de hasta 120px en móvil y 140px desde tablet, borde coral de 3px. Nombres sin mayúsculas forzadas y roles más discretos con color oscuro. Títulos de secciones reducidos, sin mayúsculas forzadas; equipo y próximos centrados y sin barra lateral.
- Próximos programas convertidos a tarjetas con `Link` al detalle, imagen `imagenes.banner`, nombre, día, horario y flecha. Se retiró su descripción larga. Dos columnas desde móvil, borde coral y foco visible; mantiene el cálculo de próximas emisiones y las traducciones existentes.
- `elegirVideosAleatorios(videos, cantidad = 2)` ahora elige una cantidad configurable sin repetir posiciones ni modificar la lista original. Detalles llama con `3`; inicio conserva los primeros dos mediante `slice(0, 2)` y no usa este sorteo.
- Columna de videos con fondo celeste, encabezado traducido «Lo último de LUZU» e ícono de YouTube. Miniaturas 16:9 con borde coral e ícono de reproducción centrado, títulos reales centrados. Los enlaces siguen abriendo YouTube.
- **Último paso confirmado en el archivo:** agregada `.programa-detalle__reciente` (sin s), con margen superior de 16px, padding de 8px, radio de 18px y fondo blanco para cada tarjeta. `.programa-detalle__recientes` (con s) es el contenedor celeste de los tres videos; no confundir las clases.

### Cómo retomar

- Seguir junto al usuario, con instrucciones pequeñas que expliquen qué reemplazar y por qué. **No editar código directamente salvo pedido explícito.** Se autorizó al asistente a agregar los colores solo en data, cambiar las traducciones de volver y actualizar este documento; los demás pasos se hicieron guiados.
- Revisar visualmente banner, equipo, próximos y videos en móvil, tablet y escritorio, con varios programas y elencos. Confirmar proporciones, textos largos, enlaces y ausencia de desbordes. El fondo general del detalle todavía es gris (`#f3f3f3`); no se implementó el fondo decorativo de la referencia. Definir ese ajuste junto al usuario, sin dar el detalle por terminado.
- Build de producción y ESLint de `src` pasaron durante esta sesión antes de los últimos retoques de encabezado y tarjeta blanca. Repetir las comprobaciones al cerrar los cambios. No se realizó revisión visual automatizada de navegador.
- El avance traído de casa está en el commit `e4ec8ab`. Los cambios de esta sesión siguen locales sin commit en data, ProgramacionResumen, detalle, utilidad de sorteo, traducciones y este documento. El asistente no hizo add, commit ni push. Mantener la rama `redisenio-impeccable`; no fusionar, publicar ni modificar el reloj de `main` como parte de este trabajo.

### Registro anterior de la misma fecha — superado por la actualización de arriba

**Retomar el rediseño de `ProgramaDetalle`, empezando por el botón para volver.** Este apartado prevalece sobre los registros anteriores. Trabajar en `redisenio-impeccable`; no fusionar, publicar, hacer commit ni push sin autorización. El usuario prefiere avanzar por partes, con explicaciones para implementar y revisar juntos; hacer cambios directamente cuando los solicite.

### Estado del detalle

- Inicio, header y footer siguen aprobados. El inicio quedó guardado en el commit `94b53c7`.
- El detalle está en desarrollo en `src/pages/ProgramaDetalle/ProgramaDetalle.jsx` y `ProgramaDetalle.css`, con cambios locales sin commit. El banner todavía no está terminado ni confirmado visualmente.
- El usuario volvió a mostrar la referencia aprobada: en celular, tarjeta rosa con borde coral, logo, horario y redes centrados y elenco debajo; en escritorio, logo, horario y redes a la izquierda y elenco a la derecha. Conservar los recursos reales del proyecto; las personas recreadas en la referencia son solo ilustrativas. Referencias guardadas en `.impeccable/mocks/approved/detalle-aprobado.png` y `referencias-diseno/mobile/detalle-mobile.png`.
- El banner usa un solo logo, una cápsula de horario con borde turquesa, botones blancos de redes con nombre e icono, y `programa.imagenes.elenco` como imagen separada; ya no usa las imágenes hero como fondo. Tiene fondo rosa, borde coral, esquinas redondeadas y distribución en columna móvil y fila desde 1025px. Comprobar visualmente proporciones, recortes y espacios transparentes de los elencos en varios programas y tamaños antes de considerarlo terminado.
- El nombre y la descripción pasaron al cuerpo, dentro de `programa-detalle__presentacion` con fondo rosa. Se retiraron reglas CSS que ya no usaban el título y la descripción anteriores. El cuerpo, el equipo, los próximos programas y la columna de videos aún necesitan adaptarse a la referencia; detalle debe mostrar tres videos y el inicio mantener dos.
- Mantener mobile first: base móvil, tablet desde 768px y escritorio desde 1025px. Conservar programación, enlaces, idiomas y comportamiento existente. No reabrir el diseño del inicio, header ni footer sin pedido.

### Punto exacto para continuar

- El botón de volver todavía muestra solo una flecha, es fijo y se oculta en escritorio; usa `navegar(-1)`. La referencia muestra un botón compacto con texto sobre el banner, visible también en escritorio. Se indicó al usuario agregar `<span>{t("detalle.volver")}</span>` debajo del icono, pero **aún no está agregado en el archivo**. Retomar ahí, comprobar el cambio y después adaptar el CSS y revisar el comportamiento de volver.
- La última compilación `npm run build` pasó después de limpiar el CSS. No se realizó una revisión visual automatizada de esta versión; no afirmar que el diseño está aprobado. Queda un espacio en blanco al final de una línea del JSX que `git diff --check` detectó.
- Impeccable está presente en el proyecto, pero al intentar iniciar su contexto el motor 0.1.55 no estaba instalado en esta computadora y no pudo crear su caché; se consultaron directamente los documentos y archivos existentes. No afirmar que el motor fue ejecutado correctamente.

### Git y archivos

Al guardar esta nota hay modificaciones locales sin commit en `ProgramaDetalle.jsx`, `ProgramaDetalle.css` y `VERSION-2.md`. No estarán disponibles en otra computadora mediante Git hasta que el usuario las confirme y suba. El reloj de videos de `main` sigue dependiendo de `version-2`; no cambiarlo como parte de este rediseño.

## Continuación vigente — 29 de diciembre de 2026

**Inicio terminado y confirmado por el usuario. Próximo paso: implementar ProgramaDetalle con el diseño aprobado.** Este apartado prevalece sobre los pendientes históricos de abajo. Conservar la rama de trabajo `redisenio-impeccable`; no fusionar ni cambiar `version-2` o `main` sin autorización.

### Inicio completado y decisiones finales

- Header y footer aprobados; conservar Shop, idiomas, redes y aviso fijo de desarrollo. Resumido completo clickeable, marquesinas con `react-fast-marquee` y vivo/offline según programación argentina.
- Galería: dos columnas en móvil y tablet, tres en escritorio. Selector de días móvil, botones desde tablet. Todos muestra el catálogo completo; días filtran y ordenan por horario; On-demand muestra su categoría. No agregar domingo.
- Retirado por pedido del usuario el título «Encontrá tu programa». No restaurarlo.
- Tarjetas con nombre, días y horario permanentes debajo de la imagen; alturas iguales por fila. Hover/foco con borde de `#fd8088` a `#29d1c5`, degradado y elenco, sin ampliar ni desplazar la tarjeta. Esquinas de imágenes redondeadas; elenco de TDA alineado abajo y ampliado al 60 % del ancho. Transición suave del degradado y respeto de movimiento reducido.
- Franja de programas de escritorio conservada. Limpiados nombres y descripciones ocultos que no se mostraban; siguen logos, elenco y horarios. Agregada reducción de movimiento.
- Creado `src/components/VideosRecientes/`, después de todo el catálogo y antes de la marquesina final. Usa los primeros dos elementos de la lista de subidas, sin sorteo. Diseño B elegido: franja celeste, «Lo último de LUZU» con ícono de YouTube, tarjetas blancas con borde coral, miniatura arriba con ícono de reproducción y título real debajo. El usuario quitó «Ver en YouTube» y su ícono externo; la tarjeta sigue siendo enlace. Una columna móvil y dos desde 768px; ancho máximo actual de 900px. Encabezado traducido a es/en/pt.
- Fondo común de galería y videos en `.pagina-inicio__contenido`, dentro de `main.pagina-inicio`. Conservadas imágenes existentes por tamaño, con ancho proporcional y repetición vertical. Gradiente blanco en extremos de cada repetición para suavizar uniones; `--alto-fondo` conserva la proporción y `--desvanecido` controla la suavidad. El resto de secciones conserva sus fondos.
- Carga compartida extraída a `src/utils/obtenerVideos.js`: consulta Supabase con espera máxima de 10 segundos por intento y respaldo `public/videos-luzu.json`. Inicio y detalles usan la utilidad. `elegirVideosAleatorios.js` solo selecciona videos de una lista; detalles conserva sus dos aleatorios hasta implementar el diseño de tres.
- Limpieza: retirados estilos antiguos `galeria-programas__texto`, transición de zoom sin uso, variable `--logo-offset`, traducción `galeria.fondo` y datos manuales `src/data/noticiasResumido.js`. Corregida la referencia obsoleta en README.

### Validación y siguiente paso

- Build de producción y ESLint de `src` pasaron durante el trabajo. El usuario confirmó visualmente el inicio; no se realizó una verificación automatizada del navegador por parte del asistente.
- Mantener mobile first: base móvil, tablet desde 768px y escritorio desde 1025px. Conservar recursos originales, datos reales y traducciones. Seguir explicando por partes qué se cambia y por qué; editar directamente cuando lo pida.
- **Retomar en detalles:** banner con logo, días/horario y redes a la izquierda y elenco a la derecha; descripción, equipo compacto y próximos programas a la izquierda; tres videos recientes a la derecha. Móvil: presentación vertical, equipo y próximos en dos columnas y videos apilados. Usar las referencias aprobadas; no reabrir el diseño de inicio, header ni footer sin pedido.
- Registro de ese momento: el asistente no hizo add, commit, push, fusión ni publicación. El inicio fue guardado posteriormente en el commit `94b53c7`; consultar el apartado vigente para los cambios pendientes.

## Registro histórico — 26 de diciembre de 2026

Actualización de tamaños confirmada: continuar inicio y detalle como mobile first con base móvil por debajo de 768px, tablet desde 768px y escritorio desde 1025px. Header y footer ya se adaptaron a esos tres tamaños y el usuario los confirmó. Mantener estos cortes al continuar con Resumido y el resto del contenido; adaptar la composición de cada sección sin alterar las decisiones de las referencias aprobadas.

- Base sin media query: celular. Agregar ajustes con `@media (min-width: 768px)` y después `@media (min-width: 1025px)`; evitar duplicar la base en bloques max-width.
- Los cortes indican el ancho de la ventana, no detectan el dispositivo. Tablet hereda la base y escritorio hereda también los ajustes de tablet; escribir solo las diferencias necesarias.
- Header de tablet en fila con dimensiones compactas, footer en fila y En vivo flotante oculto desde 768px porque ya hay acceso visible en el header.
- Al guiar cada cambio, explicar con palabras simples qué hace y por qué se recomienda antes de dar el código. Continuar por partes, sin adelantar cambios de otras secciones.

El usuario confirmó header y footer terminados. Continuar con el contenido del inicio, de arriba hacia abajo: revisar Resumido, marquesinas, vivo, galería y videos. Seguir explicando paso a paso para que el usuario implemente; editar directamente cuando lo pida.

Decisiones finales que prevalecen sobre las previews: conservar Shop; no agregar Programas al header; separadores y espacios entre En vivo, idiomas, redes y Shop en escritorio. Iconos del header blancos con sombra negra en escritorio y móvil. Footer con redes circulares grises, centradas en móvil, más juntas en escritorio y sin barra lateral. Mantener el aviso de desarrollo fijo y superpuesto abajo por pedido expreso del usuario.

Las referencias están en `referencias-diseno/`, reorganizadas por el usuario en carpetas de escritorio y móvil; revisar las rutas actuales antes de abrirlas. El inicio móvil elimina la tira de logos (se conserva en escritorio), usa un selector de días en lugar de filas de botones y mantiene todos los programas en dos columnas. En vivo flotante rojo, sin título grande duplicado sobre el reproductor. Dos videos apilados después del catálogo completo. Detalle móvil aprobado con presentación vertical, descripción, equipo y próximos en grillas de dos columnas, tres recientes apilados y footer.

### Avance de contenido y punto exacto para retomar

- Resumido: franja verde completa convertida en enlace externo, sin enlaces anidados y con foco visible. Conservada la frase superior. Base de 54px y tipografía adaptable; el usuario decidió conservar tamaños existentes de flechas y R porque se ven bien en celular.
- Marquesina: conservar `react-fast-marquee`, que el usuario confirmó que funciona bien. Se descartó la propuesta de reemplazarla con dos listas y CSS propio. Alturas de 24px móvil, 26px tablet y 30px escritorio; velocidad actual sin cambios.
- Vivo: base sin altura mínima forzada y proporción 16/9; tablet con más espacio y borde; escritorio alineado a izquierda, padding `24px 5%`, ancho `min(66%, 760px)`. El usuario eligió ese tamaño tras descartar 900px por demasiado grande y 640px por pequeño. Fondo centrado en la base y `right center` en escritorio para priorizar el gráfico de la derecha.
- Offline: imagen del usuario guardada en `public/img/ilustraciones/luzu-offline.webp`; se muestra si ningún programa está en horario argentino. Comprobación local cada 30 segundos con la utilidad existente. No consulta YouTube ni detecta su estado real o sus errores. Traducciones del texto alternativo en es/en/pt; texto de la imagen en español.
- Grilla: únicamente iniciado el ajuste del fondo. Imagen decorativa con `alt=""`, ancho 100% y alto automático, sin `object-fit: cover`, fondo blanco de sección. Así no aumenta la escala de notas al agregar tarjetas; puede quedar blanco al final. Mantener imágenes existentes; probar Todos y días con pocos resultados antes de decidir si repetir el fondo.
- **Retomar aquí:** confirmar visualmente el fondo de la grilla con Todos y filtros. Luego implementar título «Encontrá tu programa», selector de días en móvil, tarjetas con pie permanente y hover aprobado, distribución responsive y videos del inicio. El resto de la galería aún conserva el diseño anterior; no darlo por implementado.
- Detalle: diseño aprobado en imágenes, implementación del rediseño todavía pendiente.

No se ejecutaron commits ni push desde el asistente.

## Punto de continuación vigente — rediseño aprobado, 23 de diciembre de 2026

Este apartado es el punto de continuación más reciente. Rama de trabajo: `redisenio-impeccable`, creada desde `version-2` para conservar esa versión. El usuario quiere continuar en casa y seguir aprendiendo paso a paso: él implementa, el asistente explica y revisa, salvo pedido de cambios directos.

### Realizado en esta sesión

- Instalado Impeccable 4.13.20 para Codex a nivel de proyecto en `.agents/skills/impeccable`, con hooks en `.codex/hooks.json`. La instalación incluye herramientas e instrucciones; no se modificó la interfaz React ni sus CSS.
- Creado `PRODUCT.md` con contexto, restricciones y decisiones aprobadas. Leerlo antes de continuar.
- Guardadas las referencias aprobadas: `.impeccable/mocks/approved/inicio-aprobado.png` y `.impeccable/mocks/approved/detalle-aprobado.png`, con sus archivos de aprobación `.json`. Esas imágenes son la referencia, no las propuestas intermedias rechazadas.
- Inicio: estilo claro y colorido de la primera propuesta A, vivo arriba, grilla amplia con todos los programas y videos debajo. «Todos» muestra el catálogo completo, los días filtran sus programas y On-demand muestra su categoría; las seis tarjetas de la imagen solo son una muestra. Recientes queda después de todas las filas.
- Tarjetas: nombre, días y horario visibles debajo de la imagen, «Ver programa →» a la derecha. Hover: aparecen elenco y degradado y el borde cambia de `#FD8088` a `#29D1C5`, sin elevar, ampliar o desplazar la tarjeta ni cambiar la posición del logo.
- Inicio con dos videos: miniatura arriba, título real debajo y enlace a YouTube al final.
- Detalle: banner con elenco a la derecha; logo centrado a la izquierda, cápsula compacta de días/horario y redes debajo. Cuerpo en dos columnas: izquierda con título, descripción, equipo pequeño y cuatro próximos programas; derecha con tres videos recientes apilados desde la altura de la descripción.
- Mantener los recursos originales y datos reales, no las recreaciones de logos, personas ni los textos de muestra generados. Conservar los tres idiomas y los cálculos de programación. Aún no se implementaron estos diseños ni se verificó su adaptación móvil.
- Probada otra ejecución manual exitosa del reloj (#2): «Lista de videos actualizada.» y «Lista de Supabase actualizada.». No quedó confirmada una ejecución automática; revisar Actions → Reloj de videos y buscar un evento `schedule`.
- Desactivadas las estadísticas de Impeccable en la configuración de usuario de esta PC. El usuario autorizó aparte la consulta al catálogo visual y funcionó. Esa preferencia de estadísticas es local al usuario y no viaja con Git: comprobarla en casa, sin volver a solicitar una decisión ya tomada.

### Cómo continuar en casa

1. Subir esta rama desde la PC actual con los comandos de Git entregados al usuario; el asistente no ejecutó add, commit ni push.
2. En casa: `git fetch origin`, `git switch redisenio-impeccable`, `git pull --ff-only`. Si la rama aún no existe localmente, crearla siguiendo `origin/redisenio-impeccable`.
3. Leer este apartado y `PRODUCT.md`; abrir las dos imágenes aprobadas. La skill y los hooks viajan en el repositorio si se incluyen en el commit. No reinstalar ni rediseñar innecesariamente.
4. Empezar la implementación por secciones con explicación y revisión. No se acordó aún cuál componente implementar primero. El detalle necesita pasar de dos a tres videos sin alterar los dos del inicio. La adaptación móvil queda por revisar con la interfaz real.
5. No modificar `version-2` ni el reloj de `main`, que sigue leyendo su script desde `version-2`. No fusionar ni publicar sin autorización.

La paleta y la propuesta tipográfica se documentan abajo y en `PRODUCT.md`. La base oscura sugerida inicialmente quedó descartada para el contenido principal: prevalecen las imágenes claras aprobadas.

## Paleta de referencia para el rediseño — 23 de diciembre de 2026

Guardada por pedido del usuario en la rama `redisenio-impeccable`. Es una referencia para preparar propuestas; no implica aplicar cambios visuales ni publicar la v2.

### Colores proporcionados por el usuario

| Color | Código | Referencia o uso propuesto |
|---|---|---|
| Celeste cielo | `#87CEEB` | Propuesto como color principal de la interfaz |
| Naranja durazno | `#FFB17A` | Propuesto para destacados |
| Rosa | `#FF8DA8` | Acento; posible uso en En vivo, tomando la imagen compartida como referencia |
| Turquesa | `#38D1C4` | Referencia de identidad Luzu |
| Amarillo | `#F7C317` | Referencia de identidad Luzu |
| Rosa claro | `#F9D7F2` | Posibles fondos suaves o detalles |
| Rojo | `#EA173E` | Posibles acentos puntuales |
| Verde lima | `#C6FF00` | Color de Resumido, reservado para esa sección |

### Base propuesta por el asistente

Estos tonos y sus usos son una propuesta, no colores de marca confirmados por el usuario:

| Uso | Color | Código |
|---|---|---|
| Fondo general | Negro suave | `#121212` |
| Tarjetas y menú | Gris oscuro | `#202020` |
| Texto principal | Blanco suave | `#F5F5F5` |
| Texto secundario | Gris claro | `#BDBDBD` |

Orientación propuesta: mantener una base oscura, elegir uno o dos acentos por sección y conservar los colores propios de los programas. No usar todos los acentos con la misma intensidad. Usar texto oscuro sobre los tonos claros y comprobar el contraste de las combinaciones finales. La asignación definitiva se revisará con el usuario antes de implementar el rediseño.

## Punto de continuación vigente — cierre del 22 de diciembre de 2026

Este apartado reemplaza los estados anteriores sobre videos. Retomar desde aquí en la otra PC. Continuar guiando al usuario paso a paso: él implementa y el asistente explica y revisa, salvo pedido de cambios directos.

### Ya realizado y comprobado

- Creado Supabase en el plan gratuito y el bucket **privado** `videos-luzu`, limitado a JSON de 1 MB, sin versionado de objetos. Contiene `videos-luzu.json`.
- Creada y probada por el usuario la Edge Function `obtener-videos`: lee ese archivo privado y entrega la lista a la web. URL: `https://axcquvcuucrinziqvsgn.supabase.co/functions/v1/obtener-videos`. El archivo original y las claves quedan privados; los datos que recibe el navegador son públicos y se pueden consultar/copiar.
- La función admite GET y OPTIONS, usa `Headers` para CORS y permite los orígenes `http://localhost:5173` y `https://agustin-lovagnini.github.io`. La verificación JWT legacy está desactivada para permitir visitantes sin iniciar sesión. Su código se cargó en el panel de Supabase: falta guardar una copia en el repositorio para poder mantenerlo desde otra PC.
- Guardados en GitHub Repository secrets `YOUTUBE_API_KEY` y `SUPABASE_SECRET_KEY`. No copiar sus valores a archivos, React, documentación, mensajes ni registros. La clave de Supabase para Actions se llamó `github_actualizar_videos`; tiene permisos elevados, no limitados a este archivo.
- `scripts/actualizar-videos.mjs` lee el JSON privado, consulta el canal @luzutv y su lista de subidas, transforma hasta 16 videos válidos y compara el contenido. Escribe el JSON local y reemplaza el de Supabase solo cuando cada uno cambia. No genera commits ni hace push.
- Prueba real exitosa en Actions, commit `0f3b835` de `version-2`: aparecieron los registros «Lista de videos actualizada.» y «Lista de Supabase actualizada.». Las claves se mostraron enmascaradas.
- `ProgramaDetalle.jsx` consulta la función; si falla, intenta `public/videos-luzu.json` como respaldo local. Sortea hasta dos videos distintos al cambiar de programa, con enlaces externos a YouTube. Oculta Recientes durante carga o si ambas fuentes fallan o están vacías.
- Confirmada la respuesta HTTP 200 y comprobado el respaldo bloqueando la petición a Supabase desde DevTools. Se indicó retirar ese bloqueo al terminar. Las dos peticiones vistas en desarrollo corresponden al comportamiento de StrictMode; no consultan YouTube Data API.
- El workflow conserva `contents: read`. El usuario eliminó el paso `upload-artifact`: ya no se genera una copia descargable por ejecución. El respaldo `public/videos-luzu.json` sigue en el proyecto.
- Creado por el usuario en `main` el workflow `.github/workflows/reloj-videos.yml` (commit `13356fb`), con horarios programados a las 08:00, 14:00 y 20:00 de Argentina y ejecución manual. Descarga el script desde `version-2` (`ref: version-2`). Una prueba manual terminó correctamente y registró «Lista de Supabase actualizada.»; la ejecución por horario aún no está confirmada. El push a `main` volvió a publicar la versión de `main` con éxito, con conocimiento del usuario; la aplicación v2 no se fusionó.
- El usuario confirmó la configuración de conservación de 7 días en GitHub. Según la política vigente, alcanza a nuevos registros, artefactos, ejecuciones, comprobaciones y estados del repositorio; no se aplica retroactivamente a los existentes ni elimina el código o los datos de Supabase.

### Decisiones y tareas pendientes

- **Actualizar tres veces por día: 08:00, 14:00 y 20:00 de Argentina. No cada hora.** El reloj ya está configurado en `main` y pasó una prueba manual; falta confirmar una ejecución programada. Con las dos consultas actuales a YouTube serían unas 6 unidades diarias, sin contar pruebas, reintentos ni ejecuciones por push.
- No crear commits automáticos de videos. La actualización reemplaza el mismo objeto de Supabase. El respaldo local publicado queda en la versión incluida en el último despliegue; no se actualiza automáticamente por escribirlo en una ejecución temporal de Actions.
- Los registros del reloj se ven en Actions → Reloj de videos → ejecución → trabajo `actualizar` → paso «Actualizar videos». Permiten ver actualización, ausencia de cambios o errores de YouTube/Supabase. La política de conservación también alcanza a nuevas ejecuciones y estados.
- GitHub ejecuta `schedule` desde la rama predeterminada (`main`); el reloj de `main` descarga `version-2` explícitamente. Las ejecuciones programadas pueden demorarse o no llegar a ejecutarse; verificar una ejecución automática y no prometer exactitud al minuto. El workflow independiente de `version-2` sigue ejecutándose con cada push; decidir más adelante si mantenerlo.
- `main:.github/workflows/deploy.yml` publica GitHub Pages ante cualquier push a `main`. El usuario autorizó la republicación de la versión original para agregar el reloj; no fusionar ni publicar la v2 sin autorización.
- **Antes de borrar `version-2`:** una vez integrada la versión definitiva y su script en `main`, cambiar `ref: version-2` en el reloj para que use `main`, comprobar una ejecución y solo entonces considerar borrar la rama. Nuevas ramas de desarrollo no necesitan otro reloj: el de `main` continúa usando `main`; los cambios de una rama nueva se aplican al reloj solo después de integrarlos y verificarlos.
- Mejora pendiente: guardar el ID de la lista de subidas para evitar consultar el canal en cada ejecución. No es necesario para que funcione.
- Mantener uso gratuito, sin activar facturación, pruebas pagas ni servicios pagos. Nunca solicitar secretos en el chat.

Para retomar en otra PC: hacer commit y push de estos cambios desde esta computadora, traer la rama `version-2` en la otra y leer este apartado. No se hizo commit ni push desde el asistente.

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
Por decisión del usuario del 21 de diciembre de 2026, no se agregará Instagram a las tarjetas. Las tarjetas abren el detalle; el enlace de Instagram permanece dentro del detalle de cada programa.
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
- [x] Centralizar los datos de programas: eliminados los dos archivos anteriores sin referencias pendientes en `src`.
- [x] Reutilizar los componentes existentes y adaptar sus consultas a la fuente central.
- [ ] Separar visualmente los programas en vivo de los contenidos On Demand.
- [ ] Permitir consultar por día y ordenar los programas cronológicamente en `GaleriaProgramas`; mantener `ProgramacionResumen` completo y sin filtro.
- [x] Identificar el programa previsto en el detalle y mostrar las cuatro próximas emisiones con día y horario, incluyendo días sin programación.
- [x] Usar `America/Argentina/Buenos_Aires` independientemente de la ubicación del visitante.
- [x] Distinguir un programa previsto por horario mediante «En horario»; el horario por sí solo no confirma que esté en vivo.
- [ ] Incluir nombre, integrantes, días, inicio, fin, tipo, imagen representativa y enlaces oficiales cuando estén disponibles y autorizados.
- [ ] Comprobar diseño responsive y accesibilidad.

La implementación calcula el estado mediante `src/utils/estaEnVivo.js` y las próximas cuatro emisiones con `src/utils/obtenerProximosProgramas.js`, usando día y hora reales de Argentina.

Ya existen días y horarios visibles, etiquetas On Demand y un cálculo con la zona horaria de Buenos Aires. Al conectar los datos v2, revisar y adaptar lo existente antes de completar lo pendiente. La tarjeta de detalle se revisará más adelante con Impeccable.

### Punto de continuación — 19 de diciembre de 2026

El resumen, la galería y el detalle usan los datos v2. Los roles de los 18 programas están completos: Conductor, Conductora y Panelista. `obtenerEquipo()` combina los datos compartidos de cada persona con su rol en cada programa. Tati conduce Los No Talentos y Luana conduce Tarde de Amigos; sus compañeros son panelistas. Pollo y Mica conducen Un Mediodía Mejor.

Eliminados `programasGaleria.js` y `programacionResumen.js` después de comprobar que no quedaban referencias. Lint y build pasaron tras la eliminación. No retirar imágenes antiguas sin revisar sus referencias por separado.

El detalle muestra «En horario» en los tres idiomas y calcula las próximas cuatro emisiones por fecha real de Argentina, independientemente del programa abierto. Muestra día traducido y horario, con claves por slug y día. Pasaron seis escenarios y el usuario confirmó la revisión visual de esta parte en los tres idiomas y celular.

`estaEnVivo.js` usa días en lista y horas HH:mm; exporta las funciones de fecha argentina y conversión de horas para reutilizarlas. Si se agregan emisiones que crucen medianoche, revisar también el día de inicio. Las validaciones anteriores son previas al estado incompleto del filtro de galería descrito abajo.

### Filtro en galería: decisión y siguiente paso

El usuario cambió la ubicación del filtro: debe ir en `GaleriaProgramas`, arriba de las tarjetas, en la franja señalada en su captura. `ProgramacionResumen` queda como antes, completo y sin selector; ya se revirtieron allí el estado, el filtro y el botón de prueba.

- Al entrar, mostrar todos los programas, incluidos On Demand, en el orden actual de esa vista.
- [x] Agregadas las opciones Todos, lunes a sábado y On-demand. Domingo excluido por decisión del usuario.
- Al elegir un día, filtrar programas de tipo `en-vivo` cuya lista `dias` incluya el día seleccionado y ordenar por hora de inicio.
- [x] Todos restaura la lista completa; On-demand filtra sus contenidos. La separación visual adicional queda para el rediseño.
- Mostrar un mensaje traducido si no hay programación para el día elegido, por ejemplo el domingo.
- Preparar estilos responsive, selección accesible con `aria-pressed` y traducciones en los tres idiomas. El asistente realiza las traducciones cuando corresponda, según lo solicitado.

**Estado al 21 de diciembre de 2026:** el filtro de galería ya está implementado y comprobado con lint y build. Incluye Todos, lunes a sábado y On-demand, orden por hora al elegir un día, traducciones, mensaje sin resultados y estilos por selección. No agregar domingo, por decisión del usuario. Retomar la integración de videos indicada al final del documento.

Recientes todavía muestra las dos noticias manuales. Se acordó reemplazarlas por videos de Luzu, pero la implementación se hará junto con el usuario; no está hecha. Siguen pendientes el rediseño con Impeccable, la marquesina accesible y la revisión final. Instagram en tarjetas queda fuera del alcance.

Se trabajó sobre parámetros, argumentos, `return`, `.find()`, `.map()`, `.filter()`, `.includes()`, `&&`, estado, `.flatMap()`, `.sort()`, `.slice()`, exports y roles por ID. El usuario quiere razonar el filtro y el armado: continuar con preguntas y ejercicios pequeños; el usuario implementa y el asistente revisa los archivos. Dar soluciones completas o realizar cambios cuando el usuario lo solicite.

## Próximo trabajo en «Recientes»

**Acuerdo para la actualización automática:** mientras se desarrolla la versión 2, preparar un workflow programado en `main` que use el script de `version-2`, sin fusionar ni publicar la aplicación nueva. Antes de borrar `version-2`, después de integrar y comprobar la versión definitiva en `main`, cambiar el workflow para que use el script y los datos de `main` y verificar que la actualización siga funcionando. Queda pendiente definir y comprobar cómo se conserva el JSON y cómo llega al sitio publicado.

El estado actual y el punto de continuación están en el apartado «Guardado para retomar — 22 de diciembre de 2026». Los apuntes anteriores se conservan como historial y pueden describir etapas ya superadas.

### Registro histórico — primera sesión del 22 de diciembre de 2026 (superado)

- Trabajar paso a paso con el usuario: él implementa y el asistente explica y revisa, salvo pedido explícito de cambios directos. Mantener React, Vite, JavaScript y CSS; no publicar ni fusionar la versión 2 sin autorización.
- `scripts/actualizar-videos.mjs` ya consulta el canal y su lista de subidas, obtiene hasta 16 elementos, filtra incompletos y escribe `public/videos-luzu.json` solo cuando cambia. La clave se lee de `YOUTUBE_API_KEY`; nunca pedirla ni ponerla en código o capturas. El ID de la lista todavía se consulta en cada ejecución.
- Se hizo una prueba real en GitHub Actions sobre `version-2`, commit `55e574e`, con resultado exitoso y un artefacto descargable. Google Cloud mostró dos solicitudes y cero errores. El JSON descargado contenía 16 registros y fue colocado manualmente en `public/videos-luzu.json`.
- En `ProgramaDetalle.jsx`, «Recientes» ya lee ese JSON local, usa `src/utils/elegirVideosAleatorios.js` para seleccionar hasta dos videos distintos y vuelve a sortear al cambiar el slug. No mostrar mensajes de carga ni error: ocultar el `<aside>` completo durante carga, ante error o si no hay videos. El usuario confirmó que funciona en el navegador; lint y build pasaron. Los videos no se actualizan automáticamente todavía.
- El workflow actual en `version-2` se dispara con cada push a esa rama; la ejecución inicial generó un artefacto, no actualiza por sí sola el sitio ni guarda el JSON en el repositorio. Las actualizaciones locales a `checkout@v5`, `setup-node@v5` y `upload-artifact@v6` no se probaron todavía en GitHub. El workflow tiene localmente `contents: write` y un paso de `git status` añadidos durante una alternativa abandonada de commits; no hay paso de commit ni push. Antes de seguir, revisar y retirar esos permisos y pasos si se confirma el almacenamiento externo; aplicar permisos mínimos.
- El usuario no quiere commits automáticos de videos. Se conversó usar Supabase Storage para reemplazar un mismo JSON público de hasta 16 videos, sin acumular versiones; no se ha creado cuenta, proyecto, bucket ni credencial y la elección no está definitivamente confirmada. Comprobar primero condiciones del plan gratuito, necesidad de tarjeta, límites, acceso público/CORS, caché y versionado; no vincular facturación ni activar planes pagos. El secreto de escritura permanecería en GitHub, nunca en el navegador.
- Plan conversado: un workflow programado mínimo en `main` como reloj ejecutaría el script de `version-2`, sin fusionar ni publicar la app. No está creado. Antes de modificar `main`, comprobar el mecanismo de publicación real y su efecto. Antes de borrar `version-2`, una vez integrada y comprobada la versión definitiva, cambiar el reloj para usar `main` y verificarlo.
- El usuario quiere que, si falla el almacenamiento externo o se alcanza una cuota, pueda mostrarse el JSON local como respaldo; esto todavía no está implementado. Si ambos fallan, ocultar la sección. No prometer que Supabase siempre permita leer datos anteriores si restringe el servicio.
- Cifras conversadas: el JSON de la prueba ocupó 3.866 bytes; con 5 GB de transferencia y una descarga completa por lectura se estimaron unas 1,29 millones de lecturas por ciclo, sin contar otros usos ni caché. Supabase distingue cuotas de transferencia con y sin caché. Son aproximaciones, no garantías; verificar los límites vigentes, restricciones y condiciones antes de decidir.
- Punto de continuación: explicar y acordar con el usuario el servicio de almacenamiento y revisar su plan gratuito sin solicitar ni crear credenciales por adelantado. Luego diseñar juntos escritura segura, comparación, fallback, pruebas y automatización; mantener separadas la actualización de datos y la publicación de la web.
- Estado local al cierre: cambios sin commit en `.github/workflows/actualizar-videos.yml`, `src/pages/ProgramaDetalle/ProgramaDetalle.jsx`, `VERSION-2.md` y `CHANGELOG.md`; archivos nuevos `public/videos-luzu.json` y `src/utils/elegirVideosAleatorios.js`. Sin subir estos cambios no estarán disponibles en la otra computadora. No hacer commit ni push sin autorización explícita.

### Plan acordado para videos — 21 de diciembre de 2026

**Decisión:** usar YouTube Data API v3 para consultar videos públicos del canal oficial @luzutv. La alternativa del feed público se evaluó, pero no es el camino elegido actualmente. No usar scraping.

Comportamiento previsto:

- Obtener los últimos 16 videos, guardando título, enlace, dirección de miniatura e identificador. No descargar los archivos de video.
- Mostrar dos videos distintos entre sí, elegidos al azar al entrar al detalle de cada programa. Mantener esa selección mientras se lee; volver a sortear al entrar a otro detalle. Pueden repetirse entre visitas: no se acordó historial sin repeticiones.
- Cada tarjeta abrirá el video original en YouTube en otra pestaña. No insertar un reproductor ni reproducirlo en el sitio.
- Actualizar la lista aproximadamente una vez por hora mediante GitHub Actions. Sus ejecuciones programadas pueden demorarse.
- Consultar siempre los últimos 16: si se publican dos nuevos, entran esos dos y salen los dos más antiguos. No solicitar 16 videos adicionales para acumularlos cada hora.
- Si la lista no cambia, no guardar cambios ni desplegar nuevamente. Si hay errores o cuota agotada, conservar la última lista válida y limitar los reintentos.
- La web pública leerá un JSON generado por el proceso. Cambiar de página o sortear las tarjetas no hará solicitudes a YouTube Data API.

### Privacidad, cuota y uso gratuito

- La clave debe ser privada: guardarla en GitHub Secrets para el proceso externo. No ponerla en React, variables VITE_*, archivos públicos, commits, capturas, mensajes del chat ni registros de ejecución.
- Restringir la clave a YouTube Data API v3 y usarla solo para consultar datos públicos. No solicitar OAuth ni permisos sobre Gmail, Drive o cuentas privadas de YouTube. No se necesita acceso a la cuenta de Luzu ni se envía una solicitud de permiso al canal por estas consultas públicas; Google sí registra el uso del proyecto.
- Prioridad del usuario: funcionar gratis. No activar prueba de USD 300, vincular facturación ni habilitar servicios pagos para esta función. Verificar la cuota efectiva antes de activar las consultas automáticas.
- El usuario confirmó que el repositorio es público. Usar ejecutores estándar de GitHub Actions y revisar límites de almacenamiento, permisos y configuración antes de habilitar la automatización.
- La documentación consultada indica 10.000 unidades diarias predeterminadas para el grupo que incluye channels.list y playlistItems.list; cada llamada a esos dos métodos cuesta 1 unidad. No es dinero ni un límite verificado aún en la cuenta del usuario. Hay métodos con cuotas separadas.
- Guardando el ID de la lista de subidas, una consulta horaria de una página con 16 videos supone unas 24 unidades al día, más la consulta inicial del canal. Si se consulta también el canal cada hora, unas 48 unidades. Son estimaciones sin pruebas adicionales, paginación ni reintentos.
- La cuota corresponde al proyecto del usuario, no al canal de Luzu. Se reinicia a medianoche del Pacífico de EE. UU. No acumula unidades para el día siguiente; agotarla bloquea nuevas consultas, no habilita cobros automáticamente.
- Una página de resultados de la API es un grupo devuelto por una consulta, no una página de nuestra web. Navegar entre detalles usa el archivo guardado y no consume cuota de API.
- Consultar datos públicos no permite modificar la cuenta de Luzu. Aun así, no prometer ausencia total de riesgos o reclamos: respetar las condiciones de YouTube, identificar la fuente y mantener claro que es un proyecto independiente. El aviso educativo no reemplaza permisos de uso de marcas o imágenes. Revisar antes de publicar.

### Camino de trabajo y punto exacto de continuación

El usuario está usando APIs y Google Cloud por primera vez. Explicar cada concepto y pantalla antes de avanzar; guiarlo para que lo implemente él. No escribir scripts, componentes ni configuraciones por adelantado. Esta actualización autoriza solo documentación, no creación de claves, consultas automáticas, commits, push ni despliegues.

1. [x] Entrar a Google Cloud con su cuenta y crear el proyecto «Web streaming».
2. [x] Abrir APIs y servicios → Biblioteca. Este es el último estado confirmado por captura.
3. [x] Habilitada YouTube Data API v3; confirmado por captura.
4. [x] Verificada la cuota del proyecto: Queries per day = 10.000, uso 0 al revisar. Los «12 proyectos restantes» eran un límite de creación de proyectos, no la cuota de YouTube.
5. [x] Creada la clave «Videos Luzu - consulta», restringida a YouTube Data API v3, sin restricción de aplicación para la futura ejecución en GitHub Actions. Guardada como Repository secret YOUTUBE_API_KEY; confirmado por captura sin revelar su valor. No solicitarla en el chat.
6. [ ] Obtener y guardar el ID del canal y su lista de subidas; probar juntos una consulta que devuelva los últimos 16 videos.
7. [ ] Construir el script que convierte la respuesta en un JSON público, compara cambios y conserva la última lista válida ante errores.
8. [ ] Preparar GitHub Secrets y el workflow horario con permisos mínimos; definir cómo publicar solo los cambios de datos sin publicar anticipadamente la v2. La versión visible de main se conserva hasta autorización.
9. [ ] Adaptar «Recientes» para leer el JSON y sortear dos videos por visita, con mensajes traducidos de carga, vacío y fallo. Conservar las noticias actuales hasta hacer la sustitución juntos.
10. [ ] Comprobar enlaces, miniaturas, estabilidad del sorteo, cambio entre detalles, cuotas, errores, celular y accesibilidad. Actualizar documentación y publicar únicamente con autorización.

### Registro histórico — cierre del 21 de diciembre de 2026 (superado)

El usuario continuará en otra sesión. Revisado el archivo guardado `scripts/actualizar-videos.mjs`: contiene lectura de `process.env.YOUTUBE_API_KEY`, comprobación de clave, consulta del canal por forHandle=luzutv, extracción del ID de uploads y consulta de hasta 16 elementos de esa lista. Ambos fetch usan la clave en el encabezado x-goog-api-key, timeout de 10 segundos y comprobación HTTP. Después transforma los resultados a id, titulo, imagen (high/medium/default) y url, filtra los datos incompletos y detiene el script si no quedan videos válidos.

**Retomar exactamente después de esta línea, que ya está guardada:**

```js
const rutaArchivo = new URL("../public/videos-luzu.json", import.meta.url);
```

Al principio ya está el import de `readFile` y `writeFile` desde `node:fs/promises`, pero aún no se usan. Siguiente paso: explicar y construir juntos la conversión de videosValidos a JSON, la lectura del archivo anterior (contemplar que todavía no exista), la comparación y la escritura solo cuando cambie. No agregar código por adelantado.

El script NO se ejecutó contra YouTube y todavía no genera archivos. La comprobación previa de sintaxis no hizo solicitudes. No existe workflow ni ejecución programada; el secreto de GitHub no está disponible automáticamente en la computadora. Actualmente se consultaría el canal en cada ejecución (dos solicitudes); guardar su ID para reducir consultas es una mejora pendiente. Las noticias manuales siguen en el detalle. No hacer commit, push ni despliegue sin autorización.

Referencias consultadas:

- Cuotas y costos: https://developers.google.com/youtube/data/determine_quota_cost
- Configuración y conceptos: https://developers.google.com/youtube/data/getting-started
- Clave para datos públicos: https://developers.google.com/youtube/data/guides/authentication
- Condiciones: https://developers.google.com/youtube/terms/developer-policies
- GitHub Actions: https://docs.github.com/en/billing/concepts/product-billing/github-actions
