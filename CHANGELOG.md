# Historial de cambios

## Versión 2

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
