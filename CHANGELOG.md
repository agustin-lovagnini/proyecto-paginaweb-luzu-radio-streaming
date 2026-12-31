# Historial de cambios

## Versión 2

### 31 de diciembre de 2026

- Reemplazadas y organizadas las imágenes de elenco; recursos actuales en `public/img`, sin sufijo `-v2`, y datos renombrados a `data-programas.js` y `data-integrantes.js`.
- Ajustados el menú, selector y detalle para tablet, el hover de Próximos programas, la tira de elencos, Shop y Resumido. FM Luzu al Atardecer reutiliza la imagen de FM Luzu en su hero.
- Ajustado el fondo repetido para que la primera imagen no comience con el desvanecido blanco. Build y ESLint de `src` pasaron; queda revisar visualmente el último cambio.
- Comprobadas ejecuciones programadas del reloj de videos, su registro de actualización y la retención de siete días. Pendientes y decisiones registradas en la sección vigente de `VERSION-2.md`.

### 30 de diciembre de 2026

- El usuario dio por terminado el trabajo de diseño con Impeccable. Actualizados el detalle y el inicio según sus decisiones: colores por programa, fondo decorativo, distribución responsive, redes en la descripción, integrantes y próximos programas, legibilidad y proporciones de tarjetas y logos.
- Compactado el detalle y la grilla de inicio en escritorio; el usuario confirmó que se registrara el cierre del diseño. Los pendientes funcionales, de accesibilidad, videos y publicación están en el apartado vigente de `VERSION-2.md`.
- Build, ESLint de `src` y `git diff --check` pasaron al cierre; los cambios permanecen locales sin commit.

### 29 de diciembre de 2026

- Inicio terminado y confirmado por el usuario. Galería responsive con filtros, horarios permanentes, alturas parejas, hover de elenco/degradado, bordes coral/turquesa y movimiento reducido. Retirado «Encontrá tu programa» por decisión del usuario.
- Videos recientes con diseño B: fondo celeste, tarjetas con borde coral, miniatura y reproducción arriba y título real debajo. Dos primeras subidas; una columna móvil y dos desde tablet. Retirado el texto «Ver en YouTube»; la tarjeta completa mantiene el enlace.
- Extraída la consulta Supabase/respaldo local a `obtenerVideos.js`, compartida por inicio y detalles; conservado el sorteo independiente en detalles.
- Fondo continuo para grilla y videos, con imágenes responsive repetidas y desvanecido blanco para suavizar las uniones.
- Limpiados estilos, variables, traducciones y datos de noticias manuales sin uso; actualizada su referencia en README.
- Compilación y ESLint pasaron durante el trabajo. Próximo paso registrado: rediseño de detalles según referencias aprobadas, con tres videos. Sin commit, push ni publicación del asistente.

### 26 de diciembre de 2026

- Resumido: toda la franja verde abre su sitio, con foco visible, conservando frase superior y decoraciones. Ajustada la base móvil y la marca sin reducir flechas ni R por decisión del usuario.
- Conservada react-fast-marquee; alturas 24/26/30px para móvil/tablet/escritorio. Se descartó reemplazarla con CSS propio.
- Ajustado el vivo como mobile first: proporción 16/9, tamaños y espacios responsive, máximo de escritorio elegido de 760px, alineado a izquierda y fondo priorizado a la derecha.
- Iniciada la adaptación de la galería únicamente por su fondo decorativo: alt vacío, ancho completo y alto proporcional sobre blanco, evitando ampliar las notas según la cantidad de tarjetas. Pendientes revisión visual, título, selector móvil, tarjetas y recientes.

- Confirmados los puntos de corte para inicio y detalle: base móvil, tablet desde 768px y escritorio desde 1025px. Header y footer en fila desde tablet, con ajustes compactos; botón flotante solo en móvil. Usuario confirmó la adaptación y pidió mantener estas proporciones en el trabajo restante.

- Reorganizados Header.css y Footer.css como mobile first: estilos móviles en la base y ajustes de escritorio desde 1025px; eliminados sus bloques max-width sin cambiar el diseño aprobado.

- Guardada la imagen proporcionada `public/img/ilustraciones/luzu-offline.webp`. El inicio la muestra cuando ningún programa coincide con el horario argentino y vuelve al reproductor en horario, revisando cada 30 segundos. Es una decisión por programación, no detección del estado real ni de errores de YouTube. Texto alternativo traducido; la imagen proporcionada mantiene su texto en español.

- Header y footer declarados terminados por el usuario, revisados durante el trabajo en escritorio y celular. Header con selector ES/EN/PT, En vivo, redes y Shop; sin enlace Programas. Separadores entre grupos en escritorio. Menú móvil con cierre, apertura suave, desplazamiento en pantallas bajas y redes en filas de cuatro y tres.
- Iconos del header blancos con sombra negra en ambos tamaños, sin contorno negro. Footer con redes circulares grises, centradas en móvil y más juntas en escritorio; descartada la barra lateral del footer.
- Por decisión expresa del usuario, conservar el aviso de desarrollo fijo y superpuesto abajo, aunque las previews lo mostraran dentro del flujo del footer.
- Definidas referencias móviles de inicio, menú/footer y detalle, guardadas en referencias-diseno. Inicio móvil sin tira horizontal de logos, selector desplegable de días, catálogo completo en dos columnas, dos videos apilados y En vivo flotante. Detalle móvil con equipo y próximos en dos columnas y tres videos apilados.
- Header y footer cerrados; no reabrir su diseño salvo pedido. El punto de continuación actualizado del contenido está en VERSION-2.md.

### 23 de diciembre de 2026

- Preparada la rama `redisenio-impeccable` para conservar `version-2`; instalado Impeccable en el proyecto con hooks para Codex.
- Documentadas paleta, contexto del producto y decisiones de diseño. Aprobadas y guardadas las imágenes de inicio y detalle en `.impeccable/mocks/approved/`.
- Acordados filtros con catálogo completo, tarjetas con horarios permanentes y hover de elenco/degradado con borde coral a turquesa. Inicio con dos videos debajo de la grilla y detalle con tres en columna lateral.
- Sin cambios en React ni CSS: implementación y revisión móvil pendientes. Probada otra ejecución manual del reloj de videos con actualización de Supabase; ejecución automática todavía sin confirmar.
- Registrado el punto de continuación para retomar en casa con las referencias aprobadas y sin repetir la definición visual.

### 22 de diciembre de 2026

- Creado `reloj-videos.yml` en `main` con horarios de 08:00, 14:00 y 20:00 de Argentina, ejecución manual y descarga del script desde `version-2`. Prueba manual exitosa con actualización de Supabase; queda por comprobar una ejecución programada. La publicación de la versión existente de `main` terminó correctamente.
- Confirmada por el usuario la conservación de 7 días en GitHub; la política vigente alcanza a nuevas ejecuciones, comprobaciones, estados, artefactos y registros. Antes de borrar `version-2`, cambiar el reloj a `main` y probarlo.
- Integrada y comprobada la escritura de la lista de videos en Supabase Storage privado desde GitHub Actions. El script compara contenidos y reemplaza el mismo JSON solo cuando cambia, sin commits automáticos; permisos del workflow reducidos a `contents: read`.
- Creada por el usuario y probada la Edge Function `obtener-videos`, que entrega la lista del bucket privado a la web sin exponer claves privadas. Conectado el detalle a esa función y agregado el respaldo JSON local; comprobado el respaldo bloqueando la petición externa en DevTools.
- Confirmada una ejecución real exitosa en `version-2` (`0f3b835`), con actualización del JSON local y del archivo en Supabase.
- Retirado el paso de artefacto descargable del workflow; se conserva el respaldo local del proyecto.
- Elegidas tres actualizaciones diarias a las 08:00, 14:00 y 20:00 de Argentina, reemplazando el plan horario. Programación todavía pendiente: el workflow actual solo responde a push en `version-2`.
- Acordada conservación de registros por 7 días, pendiente de configurar y confirmar en GitHub. Revisado que el workflow de publicación de `main` se activa ante push; no se modificó esa rama ni se publicó la v2.
- Actualizado el punto de continuación en `VERSION-2.md` para retomar desde otra PC. Los apuntes siguientes de esta fecha describen la etapa inicial, previa a la integración de Supabase.

- Probada exitosamente la consulta real de YouTube en GitHub Actions sobre `version-2`; el usuario descargó el artefacto con 16 videos y lo colocó como JSON local en `public`.
- Conectado «Recientes» al JSON local y a una utilidad para elegir hasta dos videos. La sección se oculta durante la carga, si hay error o si la lista está vacía; se vuelve a sortear al cambiar de programa. El usuario confirmó su funcionamiento; lint y build pasaron.
- Documentado el plan para actualizar una única lista externa sin commits automáticos, el posible uso de Supabase gratuito y el respaldo local pendiente. Ningún servicio externo ni programación horaria están configurados todavía.
- Acordado estudiar un reloj mínimo en `main` que use el script de `version-2`, sin publicar la aplicación nueva, y cambiarlo a `main` antes de borrar esa rama. Pendiente revisar la publicación y los permisos.

### 21 de diciembre de 2026

- Habilitada YouTube Data API v3 y verificada en consola la cuota diaria de 10.000 con uso inicial 0. El usuario creó una clave restringida a esa API y la guardó como YOUTUBE_API_KEY en GitHub Secrets.
- Preparado junto con el usuario el script parcial scripts/actualizar-videos.mjs: consultas del canal y sus últimos 16 videos, control HTTP/timeout, transformación de datos y descarte de resultados incompletos. Aún no se ejecutó contra la API ni se guarda el JSON; se continuará con lectura, comparación y escritura del archivo público.
- Documentado el camino acordado para los videos: YouTube Data API v3, clave privada en GitHub Secrets y proceso horario en GitHub Actions que genera una lista pública de los últimos 16 videos. La web sorteará dos por visita al detalle sin consultar la API desde el navegador. Es un plan pendiente, no una integración implementada.
- El usuario creó el proyecto «Web streaming» en Google Cloud y llegó a la Biblioteca de APIs. Queda habilitar YouTube Data API v3 y comprobar la cuota antes de crear credenciales. Prioridad: uso gratuito, consultas de datos públicos y aprendizaje acompañado paso a paso.
- Completado el filtro de galería: Todos, lunes a sábado y On-demand; orden por hora para días, mensajes sin resultados y traducciones. Domingo excluido por decisión del usuario. Botones con colores Luzu al interactuar o seleccionar.
- Incorporadas dos noticias manuales de Resumido en «Recientes», con imágenes, títulos y enlaces externos. El usuario comprobó sus enlaces; ajustados los estilos de imágenes y enlaces.
- Acordado reemplazar esas noticias por dos videos aleatorios del canal @luzutv, con miniatura y título, enlaces externos a YouTube y actualización automática. La implementación queda pendiente para construirla juntos paso a paso; se actualizó únicamente la documentación de esta decisión.
- Retirada del alcance la incorporación de Instagram en tarjetas, por decisión del usuario. Las tarjetas siguen abriendo el detalle y el enlace de Instagram permanece en el detalle de cada programa.

### 19 de diciembre de 2026

- Cambiada la etiqueta del detalle a «En horario», con traducciones en español, inglés y portugués, para distinguir la programación de una transmisión confirmada.
- Creado `obtenerProximosProgramas.js`: calcula las siguientes cuatro emisiones con el día y la hora de Argentina, excluye On Demand, contempla días sin programación y ordena por minutos hasta el inicio. Las emisiones que ya empezaron pasan a la semana siguiente para ese día.
- Conectado ese cálculo al detalle, mostrando día traducido y horario, con claves por slug y día de emisión. Exportadas las funciones de fecha argentina y conversión de horas para reutilizarlas.
- Comprobados seis escenarios de próximos programas, incluidos fin de semana, inicio exacto y lista vacía. El usuario confirmó la revisión visual, los idiomas y celular de esta parte.
- Incorporados los roles por ID en los 18 programas a partir del JSON y las confirmaciones del usuario, usando Conductor, Conductora y Panelista. `obtenerEquipo()` combina los datos compartidos de cada persona con su rol por programa.
- Confirmadas Tati como conductora de Los No Talentos y Luana como conductora de Tarde de Amigos; los demás integrantes de esos dos programas son panelistas. Pollo y Mica siguen como conductores de Un Mediodía Mejor.
- Eliminados `programasGaleria.js` y `programacionResumen.js` tras comprobar que ya no se importaban. Lint y build aprobados después de la eliminación.
- Restaurado `ProgramacionResumen` sin filtro, por indicación del usuario. El filtro por día se hará en la galería, encima de sus tarjetas, mostrando todos los programas al entrar.
- Inicio pendiente del filtro de galería: hay un estado `diaSeleccionado` con valor `todos`, pero todavía falta importar `useState`; no hay filtro ni botones implementados. No se avanzó en esta implementación al registrar el punto de continuación.

### 18 de diciembre de 2026

- Conectada la galería a los 18 programas v2: imágenes mediante `rutaAsset`, claves por ID, días traducidos, horarios de inicio y fin y etiquetas On Demand. Retiradas las referencias a ajustes de elenco que no existen en v2.
- Conectado el detalle a los datos v2 mediante slug, con logos, fondos para escritorio y celular, Instagram y descripciones desde los archivos de idiomas.
- Adaptado el equipo del detalle a los integrantes compartidos: fotos con fondo, claves por ID, nombres reales y roles visibles solo cuando estén cargados. Retirados los integrantes de ejemplo.
- Migrada la lista de próximos programas a v2 y adaptados sus horarios y descripciones; todavía sigue el orden de la lista, pendiente del cálculo por fecha real.
- Adaptado `estaEnVivo.js` a días en lista y horas `HH:mm`, manteniendo la zona horaria argentina. Eliminadas las funciones de conversión del formato anterior y actualizados los comentarios.
- Comprobado el cálculo antes, al inicio, durante y al final de una emisión, en un día sin esa emisión y para On Demand: seis casos correctos. Lint final aprobado; compilación aprobada durante la migración de la galería, pendiente de repetir tras completar el detalle.

### Trabajo anterior

- Conectado el resumen de programación a los datos v2, con colores por slug y alternativas para imágenes faltantes.
- Agregadas traducciones para cada día de la semana y descripciones actualizadas de programas en español, inglés y portugués.
- Incorporadas las imágenes disponibles de Un Mediodía Mejor y Tarde de Amigos y confirmados los integrantes de cuatro programas.
- Actualizado el enlace de WhatsApp con el número confirmado y el enlace de YouTube al canal oficial.
- Actualizado automáticamente el año del aviso de derechos del pie de página, conservando los avisos existentes.
- Conectadas las traducciones en español, inglés y portugués a los textos, la programación y las páginas de programas; el idioma del documento acompaña la selección.
