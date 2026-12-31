const dias = {
    'lunes a viernes': 'lunesAViernes',
    'lunes y miercoles': 'lunesYMiercoles',
    lunes: 'lunes',
    martes: 'martes',
    miercoles: 'miercoles',
    jueves: 'jueves',
    viernes: 'viernes',
    sabado: 'sabado',
    domingo: 'domingo',
}

const roles = {
    conductor: 'conductor',
    conductora: 'conductora',
    panelista: 'panelista',
    humorista: 'humorista',
    humor: 'humor',
}

const normalizar = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function traducirDia(t, dia) {
    if (!dia) return ''
    const clave = dias[normalizar(dia)]
    return clave ? t(`programacion.${clave}`) : dia
}

export function traducirDias(t, diasPrograma = []) {
    return diasPrograma.join(',') === 'lunes,martes,miercoles,jueves,viernes'
        ? traducirDia(t, 'lunes a viernes')
        : diasPrograma.map((dia) => traducirDia(t, dia)).join(' - ')
}

export function traducirHorario(t, horario) {
    if (!horario) return ''
    const partes = horario.split(/\s+a\s+/i)
    return partes.length === 2 ? t('programacion.horario', { inicio: partes[0], fin: partes[1] }) : horario
}

export function traducirRol(t, rol) {
    if (!rol) return ''
    const clave = roles[normalizar(rol)]
    return clave ? t(`roles.${clave}`) : rol
}
