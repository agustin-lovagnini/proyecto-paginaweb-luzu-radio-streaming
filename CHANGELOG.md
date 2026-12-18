# Historial de cambios

## Versión 2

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
