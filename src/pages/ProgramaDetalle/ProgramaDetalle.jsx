import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import redesSociales from "../../data/redesSociales";
import estaEnVivo from "../../utils/estaEnVivo";
import {
    traducirDia,
    traducirHorario,
    traducirRol,
} from "../../utils/traduccionesProgramas";
import "./ProgramaDetalle.css";
import programasV2 from "../../data/programas-v2";
import rutaAsset from "../../utils/rutaAsset";
import obtenerProximosProgramas from "../../utils/obtenerProximosProgramas";
import elegirVideosAleatorios from "../../utils/elegirVideosAleatorios";

const URL_VIDEOS =
    "https://axcquvcuucrinziqvsgn.supabase.co/functions/v1/obtener-videos";

async function leerVideos(url) {
    const respuesta = await fetch(url, {
        signal: AbortSignal.timeout(10000),
    });

    if (!respuesta.ok) {
        throw new Error("No se pudo cargar la lista de videos");
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos) || datos.length === 0) {
        throw new Error("La lista de videos está vacía o no es válida");
    }

    return datos;
}

function ProgramaDetalle() {
    const { t } = useTranslation();
    const { slug } = useParams();
    const navegar = useNavigate();
    const [ahora, setAhora] = useState(() => new Date());
    const [videos, setVideos] = useState([]);
    const [errorVideos, setErrorVideos] = useState(false);
    const [cargandoVideos, setCargandoVideos] = useState(true);

    const programa = programasV2.find((programa) => programa.slug === slug);
    const equipo = programa?.equipo || [];

    // Carga y sortea videos al cambiar de programa; ignora cargas anteriores.
    useEffect(() => {
        let activa = true;
        async function cargarVideos() {
            setCargandoVideos(true);
            setErrorVideos(false);
            try {
                let datos;

                try {
                    datos = await leerVideos(URL_VIDEOS);
                } catch {
                    datos = await leerVideos(rutaAsset("videos-luzu.json"));
                }
                if (activa) {
                    setVideos(elegirVideosAleatorios(datos));
                }
            } catch (error) {
                if (activa) {
                    console.error("Error al cargar los videos:", error);
                    setErrorVideos(true);
                }
            } finally {
                if (activa) {
                    setCargandoVideos(false);
                }
            }
        }

        cargarVideos();
        return () => {
            activa = false;
        };
    }, [slug]);

    // Actualiza la hora cada minuto para mantener la programación al día.
    useEffect(() => {
        const intervalo = window.setInterval(() => {
            setAhora(new Date());
        }, 60000);

        return () => window.clearInterval(intervalo);
    }, []);

    // Vuelve al inicio de la página al abrir otro programa.
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [slug]);

    if (!programa) {
        return (
            <main className="programa-detalle">
                <h1>{t("detalle.noEncontrado")}</h1>
            </main>
        );
    }

    const palabrasNombre = programa.nombre.split(" ");
    const ultimaPalabraNombre = palabrasNombre.pop();
    const inicioNombre = palabrasNombre.join(" ");
    const rutaLogoPrograma = rutaAsset(programa.imagenes.logo);
    const descripcionPrograma = t(`descripciones.${programa.slug}`, {
        defaultValue: t("detalle.descripcionPredeterminada"),
    });
    const redesPrograma = [
        {
            nombre: "Instagram",
            url: programa.instagram,
            icono: "fa-brands fa-instagram",
            color: "#e1306c",
        },
        {
            ...redesSociales.find((redSocial) => redSocial.nombre === "YouTube"),
            color: "#ff0000",
        },
        {
            ...redesSociales.find((redSocial) => redSocial.nombre === "Twitch"),
            color: "#9146ff",
        },
    ].filter((redSocial) => redSocial.url);
    const programaEstaEnVivo = estaEnVivo(programa, ahora);
    const proximosProgramas = obtenerProximosProgramas(programasV2, ahora);

    return (
        <>
            <Header />

            <main className="programa-detalle">
                <button
                    type="button"
                    className="programa-detalle__boton-volver"
                    aria-label={t("detalle.volver")}
                    onClick={() => navegar(-1)}
                >
                    <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                </button>

                <section
                    className="programa-detalle__hero"
                    style={{
                        "--hero-imagen": `url(${rutaAsset(programa.imagenes.heroDesktop)})`,
                        "--hero-imagen-mobile": `url(${rutaAsset(programa.imagenes.heroMobile)})`,
                    }}
                >
                    <div
                        className="programa-detalle__hero-imagen"
                        aria-hidden="true"
                    ></div>

                    {rutaLogoPrograma && (
                        <img
                            className="programa-detalle__logo programa-detalle__logo--desktop"
                            src={rutaLogoPrograma}
                            alt=""
                            aria-hidden="true"
                        />
                    )}

                    <div className="programa-detalle__contenido">
                        {programaEstaEnVivo && (
                            <p className="programa-detalle__estado">{t("comun.enHorario")}</p>
                        )}

                        <h1>
                            {inicioNombre && (
                                <span className="programa-detalle__titulo-linea">
                                    {inicioNombre}
                                </span>
                            )}
                            <span className="programa-detalle__titulo-linea programa-detalle__titulo-linea--destacada">
                                {ultimaPalabraNombre}
                            </span>
                        </h1>

                        <p className="programa-detalle__horario-hero">
                            {programa.tipo === "en-vivo" ? (
                                <>
                                    <span>
                                        {programa.dias.join(",") ===
                                            "lunes,martes,miercoles,jueves,viernes"
                                            ? traducirDia(t, "lunes a viernes")
                                            : programa.dias
                                                .map((dia) => traducirDia(t, dia))
                                                .join(" - ")}
                                    </span>

                                    <span>
                                        {traducirHorario(t, `${programa.inicio} a ${programa.fin}`)}
                                    </span>
                                </>
                            ) : (
                                t("comun.onDemand")
                            )}
                        </p>

                        <p className="programa-detalle__descripcion programa-detalle__descripcion--hero">
                            {descripcionPrograma}
                        </p>

                        <nav
                            className="programa-detalle__redes"
                            aria-label={t("detalle.redes", { programa: programa.nombre })}
                        >
                            {redesPrograma.map((redSocial) => (
                                <a
                                    href={redSocial.url}
                                    key={redSocial.nombre}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={redSocial.nombre}
                                    style={{ "--color-red-programa": redSocial.color }}
                                >
                                    <i className={redSocial.icono} aria-hidden="true"></i>
                                </a>
                            ))}
                        </nav>

                        {rutaLogoPrograma && (
                            <img
                                className="programa-detalle__logo programa-detalle__logo--mobile"
                                src={rutaLogoPrograma}
                                alt={t("detalle.logo", { programa: programa.nombre })}
                            />
                        )}
                    </div>
                </section>

                <section className="programa-detalle__cuerpo">
                    <div className="programa-detalle__principal">
                        <div className="programa-detalle__equipo">
                            <h2>{t("detalle.equipo")}</h2>

                            <div className="programa-detalle__integrantes">
                                {equipo.map((integrante) => (
                                    <article
                                        className="programa-detalle__integrante"
                                        key={integrante.id}
                                    >
                                        {integrante.fotos?.conFondo ? (
                                            <img
                                                className="programa-detalle__avatar"
                                                src={rutaAsset(integrante.fotos.conFondo)}
                                                alt={integrante.nombre}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="programa-detalle__avatar"></div>
                                        )}

                                        <h3>{integrante.nombre}</h3>

                                        {integrante.rol && <p>{traducirRol(t, integrante.rol)}</p>}
                                    </article>
                                ))}
                            </div>
                        </div>

                        <section
                            className="programa-detalle__proximos"
                            aria-labelledby="programa-detalle-proximos"
                        >
                            <h2 id="programa-detalle-proximos">{t("detalle.proximos")}</h2>

                            <div className="programa-detalle__proximos-lista">
                                {proximosProgramas.map((proximoPrograma) => (
                                    <article
                                        className="programa-detalle__proximo"
                                        key={`${proximoPrograma.slug}-${proximoPrograma.diaEmision}`}
                                    >
                                        <span>{traducirDia(t, proximoPrograma.diaEmision)}</span>
                                        <span>
                                            {traducirHorario(
                                                t,
                                                `${proximoPrograma.inicio} a ${proximoPrograma.fin}`,
                                            )}
                                        </span>
                                        <strong>{proximoPrograma.nombre}</strong>
                                        <p>
                                            {t(`descripciones.${proximoPrograma.slug}`, {
                                                defaultValue: "",
                                            })}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </section>
                    </div>

                    {!cargandoVideos && !errorVideos && videos.length > 0 && (
                        <aside className="programa-detalle__recientes">
                            <h2>{t("detalle.recientes")}</h2>
                            {videos.map((video) => (
                                <a
                                    key={video.id}
                                    href={video.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <article className="programa-detalle__reciente">
                                        <img
                                            src={video.imagen}
                                            alt=""
                                            className="programa-detalle__reciente-imagen"
                                            loading="lazy"
                                        />
                                        <h3>{video.titulo}</h3>
                                    </article>
                                </a>
                            ))}
                        </aside>
                    )}
                </section>
            </main>

            <Footer />
        </>
    );
}

export default ProgramaDetalle;
