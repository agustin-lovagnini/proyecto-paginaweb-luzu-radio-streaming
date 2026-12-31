import './BotonVivo.css'
import { useTranslation } from 'react-i18next'

function BotonVivo() {
    const { t } = useTranslation()
    return (
        <a
            href="https://www.youtube.com/watch?v=7hXe5dUGipk"
            target="_blank"
            rel="noopener noreferrer"
            className="boton-vivo-flotante"
            aria-label={t('comun.verEnVivo')}
        >
            <span className="fa-solid fa-circle" aria-hidden="true"></span>
            <span>{t('comun.enVivo')}</span>
        </a>
    )
}

export default BotonVivo
