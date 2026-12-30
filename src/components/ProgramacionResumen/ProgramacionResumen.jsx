import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { traducirDia, traducirHorario } from '../../utils/traduccionesProgramas'
import './ProgramacionResumen.css'
import programasV2 from '../../data/programas-v2'
import rutaAsset from '../../utils/rutaAsset'

function ProgramacionResumen() {
    const { t } = useTranslation()
    const programas = programasV2

    return (
        <section className="programacion-resumen" aria-label={t('programacion.descripcion')}>
            <div className="programacion-resumen__contenido">
                <ul className="programacion-resumen__lista">
                    {programas.map((programa) => {
                        const esOnDemand = programa.tipo === 'on-demand'
                        
                        const logo = programa.imagenes?.logo
                            ? rutaAsset(programa.imagenes.logo)
                            : null

                        const fondo = programa.imagenes?.banner
                            ? rutaAsset(programa.imagenes.banner)
                            : null

                        const imagenElenco = programa.imagenes?.elenco
                            ? rutaAsset(programa.imagenes.elenco)
                            : null

                        const diasPrograma = programa.dias?.join(',') === 'lunes,martes,miercoles,jueves,viernes'
                            ? traducirDia(t, 'lunes a viernes')
                            : (programa.dias || []).map((dia) => traducirDia(t, dia)).join(' - ')

                        const slug = programa.slug

                        const horarioPrograma = programa.inicio && programa.fin
                            ? `${programa.inicio} a ${programa.fin}`
                            : ''

                        const horario = esOnDemand ? t('comun.onDemand') : `${diasPrograma} · ${traducirHorario(t, horarioPrograma)}`

                        const colorPrograma = programa.color || '#ff756b'

                        return (
                            <li
                                className="programacion-resumen__item"
                                key={programa.id}
                                style={{ '--programa-color': colorPrograma }}
                            >
                                <Link
                                    className="programacion-resumen__link"
                                    to={slug ? `/programas/${slug}` : '#'}
                                >
                                    {fondo && (
                                        <img
                                            className="programacion-resumen__imagen"
                                            src={fondo}
                                            alt=""
                                            aria-hidden="true"
                                            loading="lazy"
                                        />
                                    )}

                                    <span className="programacion-resumen__sombra" aria-hidden="true" />

                                    {imagenElenco && (
                                        <img
                                            className="programacion-resumen__elenco"
                                            src={imagenElenco}
                                            alt=""
                                            aria-hidden="true"
                                            loading="lazy"
                                        />
                                    )}

                                    <span className="programacion-resumen__datos">
                                        {logo ? (
                                            <img
                                                className="programacion-resumen__logo"
                                                src={logo}
                                                alt={programa.nombre}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <span className="programacion-resumen__logo">
                                                {programa.nombre}
                                            </span>
                                        )}

                                        <span className="programacion-resumen__meta">
                                            {esOnDemand ? (
                                                <strong className="programacion-resumen__on-demand">
                                                    {t('comun.onDemand')}
                                                </strong>
                                            ) : (
                                                <>
                                                    <span className="programacion-resumen__dia">
                                                        {diasPrograma}
                                                    </span>
                                                    <strong className="programacion-resumen__horario">
                                                        {traducirHorario(t, horarioPrograma)}
                                                    </strong>
                                                </>
                                            )}
                                        </span>

                                        
                                    </span>

                                    <span className="sr-only">{`${programa.nombre}: ${horario}`}</span>
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}

export default ProgramacionResumen
