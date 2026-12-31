import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import redesSociales from '../../data/redesSociales'
import rutaAsset from '../../utils/rutaAsset'
import './Footer.css'

function Footer() {
    const { t } = useTranslation()
    const redesFooter = redesSociales.filter((redSocial) =>
        redSocial.mostrarEn.includes('footer')
    )

    return (
        <>
            <footer className="pie-sitio">
                <div className="pie-sitio__contenedor">
                    <div className="pie-sitio__logo">
                        <Link to="/">
                            <img
                                src={rutaAsset('img/logos/logo-footer.webp')}
                                alt={t('comun.logoLuzu')}
                                loading="lazy"
                            />
                        </Link>
                    </div>

                    <nav className="pie-sitio__nav" aria-label={t('footer.redes')}>
                        <ul className="pie-sitio__redes">
                            {redesFooter.map((redSocial) => (
                                <li className="pie-sitio__red" key={redSocial.nombre}>
                                    <a
                                        href={redSocial.url}
                                        aria-label={redSocial.nombre}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className={redSocial.icono} aria-hidden="true"></i>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <p className="pie-sitio__copyright">
                    {t('footer.derechos', { anio: new Date().getFullYear() })}
                </p>
            </footer>

            <p className="aviso-desarrollo">
                {t('footer.aviso')}
            </p>
        </>
    )
}

export default Footer
