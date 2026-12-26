import rutaAsset from '../../utils/rutaAsset'
import './SeccionResumido.css'
import { useTranslation } from "react-i18next";

function SeccionResumido() {
    const { t } = useTranslation();
    return (
        <section className="seccion-resumido">
            <h2 className="seccion-resumido__titulo">
                {t('resumido.titulo')}
            </h2>

            <a
                className="seccion-resumido__contenido"
                href="https://www.resumido.info/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <div className="seccion-resumido__decoracion">
                    <img
                        className="seccion-resumido__r"
                        src={rutaAsset('img/logos/R-resumido.webp')}
                        alt=""
                        aria-hidden="true"
                    />
                    <img
                        className="seccion-resumido__flechas seccion-resumido__flechas--volteadas"
                        src={rutaAsset('img/ilustraciones/flechas-negras.webp')}
                        alt=""
                        aria-hidden="true"
                    />
                    <img
                        className="seccion-resumido__flechas seccion-resumido__flechas--volteadas seccion-resumido__flechas--blancas"
                        src={rutaAsset('img/ilustraciones/flechas-blancas.webp')}
                        alt=""
                        aria-hidden="true"
                    />
                </div>

                <h3 className="seccion-resumido__marca">
                    RESUMIDO
                </h3>

                <div className="seccion-resumido__decoracion">
                    <img
                        className="seccion-resumido__flechas seccion-resumido__flechas--blancas"
                        src={rutaAsset('img/ilustraciones/flechas-blancas.webp')}
                        alt=""
                        aria-hidden="true"
                    />
                    <img
                        className="seccion-resumido__flechas"
                        src={rutaAsset('img/ilustraciones/flechas-negras.webp')}
                        alt=""
                        aria-hidden="true"
                    />
                    <img
                        className="seccion-resumido__r"
                        src={rutaAsset('img/logos/R-resumido.webp')}
                        alt=""
                        aria-hidden="true"
                    />
                </div>
            </a>
        </section>
    )
}

export default SeccionResumido
