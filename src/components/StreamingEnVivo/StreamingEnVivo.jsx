import rutaAsset from '../../utils/rutaAsset'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import programas from '../../data/data-programas'
import estaEnVivo from '../../utils/estaEnVivo'
import './StreamingEnVivo.css'

function StreamingEnVivo() {
    const { t } = useTranslation()
    const [ahora, setAhora] = useState(() => new Date())
    const hayProgramaEnHorario = programas.some((programa) => estaEnVivo(programa, ahora))

    useEffect(() => {
        const intervalo = window.setInterval(() => setAhora(new Date()), 30000)
        return () => window.clearInterval(intervalo)
    }, [])

    return (
        <section className="seccion-streaming-en-vivo">
            <picture className="seccion-streaming-en-vivo__fondo">
                <source
                    media="(min-width: 1025px)"
                    srcSet={rutaAsset('img/fondos/fondos-seccion-inicial/fondo-streaming-en-vivo-desktop.webp')}
                    type="image/webp"
                />

                <img
                    src={rutaAsset('img/fondos/fondos-seccion-inicial/fondo-streaming-en-vivo-mobile-tablet.webp')}
                    alt={t('streaming.fondo')}
                />
            </picture>

            <div className="seccion-streaming-en-vivo__video">
                {hayProgramaEnHorario ? (
                    <iframe
                    src="https://www.youtube.com/embed/live_stream?channel=UCTHaNTsP7hsVgBxARZTuajw"
                    title={t('streaming.titulo')}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    />
                ) : (
                    <img
                        className="seccion-streaming-en-vivo__offline"
                        src={rutaAsset('img/ilustraciones/luzu-offline.webp')}
                        alt={t('streaming.offline')}
                    />
                )}
            </div>
        </section>
    )
}

export default StreamingEnVivo
