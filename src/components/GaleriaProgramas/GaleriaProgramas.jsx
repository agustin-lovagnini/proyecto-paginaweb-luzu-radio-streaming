import { Link } from "react-router-dom";
import programasV2 from "../../data/programas-v2";
import rutaAsset from "../../utils/rutaAsset";
import {
    traducirDia,
    traducirHorario,
} from "../../utils/traduccionesProgramas";
import "./GaleriaProgramas.css";
import { useTranslation } from "react-i18next";

function GaleriaProgramas() {
    const { t } = useTranslation();

    
    return (
        <section className="galeria-programas">
            <picture className="galeria-programas__fondo">
                <source
                    media="(min-width: 1920px)"
                    srcSet={rutaAsset(
                        "img/fondos/fondos-main/fondo-pagina-index/fondo-main-desktop-2560×1440.webp",
                    )}
                    type="image/webp"
                />
                <source
                    media="(min-width: 1025px)"
                    srcSet={rutaAsset(
                        "img/fondos/fondos-main/fondo-pagina-index/fondo-main-desktop.webp",
                    )}
                    type="image/webp"
                />
                <img
                    src={rutaAsset(
                        "img/fondos/fondos-main/fondo-pagina-index/fondo-main-mobile-tablet.webp",
                    )}
                    alt={t("galeria.fondo")}
                />
            </picture>

            <div className="galeria-programas__lista">
                {programasV2.map((programa) => (
                    <article className="galeria-programas__programa" key={programa.id}>
                        <Link to={`/programas/${programa.slug}`}>
                            <img
                                className="galeria-programas__imagen"
                                src={rutaAsset(programa.imagenes.banner)}
                                alt={programa.nombre}
                                loading="lazy"
                            />

                            <div className="galeria-programas__superpuesta">
                                <p className="galeria-programas__texto">
                                    {programa.tipo === "on-demand" ? (
                                        <span>{t("comun.onDemand")}</span>
                                    ) : (
                                        <>
                                            <span>
                                                {programa.dias.join(',') === 'lunes,martes,miercoles,jueves,viernes'
                                                    ? traducirDia(t, 'lunes a viernes')
                                                    : programa.dias.map((dia) => traducirDia(t, dia)).join(' - ')}
                                            </span>
                                            <span>{traducirHorario(t, `${programa.inicio} a ${programa.fin}`,)}</span>
                                        </>
                                    )}
                                </p>

                                <img
                                    className="galeria-programas__elenco"
                                    src={rutaAsset(programa.imagenes.elenco)}
                                    alt={t("galeria.elenco", { programa: programa.nombre })}
                                    loading="lazy"
                                />
                            </div>
                        </Link>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default GaleriaProgramas;
