const ZONA_HORARIA_ARGENTINA = 'America/Argentina/Buenos_Aires'

// Deja los textos en un formato facil de comparar: minusculas, sin tildes y sin espacios extra.
function normalizarTexto(texto = '') {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
}

// Toma una fecha cualquiera y la convierte a dia + minutos usando siempre la hora de Argentina.
function obtenerFechaArgentina(fecha) {
    const partes = new Intl.DateTimeFormat('es-AR', {
        weekday: 'long',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: ZONA_HORARIA_ARGENTINA,
    }).formatToParts(fecha)

    const valorParte = (tipo) => partes.find((parte) => parte.type === tipo)?.value

    return {
        dia: normalizarTexto(valorParte('weekday')),
        minutos: Number(valorParte('hour')) * 60 + Number(valorParte('minute')),
    }
}

// Convierte una hora v2 como "10:30" en minutos desde medianoche: 10 * 60 + 30.
function parsearHora(hora) {
    const [horas = '0', minutos = '0'] = hora.trim().split(':')

    return Number(horas) * 60 + Number(minutos)
}

// Compara minutos: incluye el inicio y excluye el fin. Si el rango cruza medianoche, compara ambos tramos.
function estaDentroDelHorario(minutosActuales, rangoHorario) {
    if (rangoHorario.inicio <= rangoHorario.fin) {
        return minutosActuales >= rangoHorario.inicio && minutosActuales < rangoHorario.fin
    }

    return minutosActuales >= rangoHorario.inicio || minutosActuales < rangoHorario.fin
}

// Comprueba si la fecha coincide con los dias y horas del programa v2, usando la hora de Argentina.
// El resultado indica coincidencia con la programacion; no confirma una transmision activa en YouTube.
function estaEnVivo(programa, fecha = new Date()) {
    if (
        programa?.tipo !== "en-vivo"
        || !programa.inicio
        || !programa.fin
    ) {
        return false
    }

    const diasPrograma = programa.dias || []
    const rangoHorario = {
        inicio: parsearHora(programa.inicio),
        fin: parsearHora(programa.fin),
    }
    const fechaArgentina = obtenerFechaArgentina(fecha)

    return Boolean(
        rangoHorario
        && diasPrograma.includes(fechaArgentina.dia)
        && estaDentroDelHorario(fechaArgentina.minutos, rangoHorario)
    )
}

export { obtenerFechaArgentina, parsearHora }
export default estaEnVivo
