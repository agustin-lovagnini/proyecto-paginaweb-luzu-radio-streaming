import rutaAsset from '../../utils/rutaAsset'
import { useTranslation } from 'react-i18next'
import './StreamingEnVivo.css'

function StreamingEnVivo() {
    const { t } = useTranslation()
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
                <iframe
                    src="https://www.youtube.com/embed/live_stream?channel=UCTHaNTsP7hsVgBxARZTuajw"
                    title={t('streaming.titulo')}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                />
            </div>
        </section>
    )
}

export default StreamingEnVivo
