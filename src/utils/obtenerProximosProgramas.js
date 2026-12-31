import { obtenerFechaArgentina, parsearHora } from './estaEnVivo'

const DIAS_SEMANA = [
    'lunes',
    'martes',
    'miercoles',
    'jueves',
    'viernes',
    'sabado',
    'domingo',
]

function obtenerProximosProgramas(programas, fecha = new Date()) {
    const fechaArgentina = obtenerFechaArgentina(fecha)
    const indiceDiaActual = DIAS_SEMANA.indexOf(fechaArgentina.dia)

    const programasEnVivo = programas.filter(
        (programa) => programa.tipo === 'en-vivo'
    )

    const emisiones = programasEnVivo.flatMap((programa) => {
        return programa.dias.map((dia) => {
            const indiceDiaEmision = DIAS_SEMANA.indexOf(dia)
            let diasHastaEmision =
                (indiceDiaEmision - indiceDiaActual + 7) % 7

            const inicioEnMinutos = parsearHora(programa.inicio)

            let minutosHastaEmision =
                diasHastaEmision * 24 * 60
                + inicioEnMinutos
                - fechaArgentina.minutos

            if (minutosHastaEmision <= 0) {
                diasHastaEmision += 7
                minutosHastaEmision += 7 * 24 * 60
            }

            return {
                ...programa,
                diaEmision: dia,
                diasHastaEmision,
                minutosHastaEmision,
            }
        })
    })
    return emisiones
        .sort((a, b) => a.minutosHastaEmision - b.minutosHastaEmision)
        .slice(0, 4)
}

export default obtenerProximosProgramas