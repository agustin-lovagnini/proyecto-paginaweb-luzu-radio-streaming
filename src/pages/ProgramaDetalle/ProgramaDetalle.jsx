import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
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
import programas from "../../data/data-programas";
import rutaAsset from "../../utils/rutaAsset";
import obtenerProximosProgramas from "../../utils/obtenerProximosProgramas";
import elegirVideosAleatorios from "../../utils/elegirVideosAleatorios";
import obtenerVideos from "../../utils/obtenerVideos";

function ProgramaDetalle() {
    const { t } = useTranslation();
    const { slug } = useParams();
    const [ahora, setAhora] = useState(() => new Date());
    const [videos, setVideos] = useState([]);
    const [errorVideos, setErrorVideos] = useState(false);
    const [cargandoVideos, setCargandoVideos] = useState(true);

    const programa = programas.find((programa) => programa.slug === slug);
    const equipo = programa?.equipo || [];

    // Carga y sortea videos al cambiar de programa; ignora cargas anteriores.
    useEffect(() => {
        let activa = true;
        async function cargarVideos() {
            setCargandoVideos(true);
            setErrorVideos(false);
            try {
                const datos = await obtenerVideos();
                if (activa) {
                    setVideos(elegirVideosAleatorios(datos, 3));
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
    const enlacesRedes = redesPrograma.map((redSocial) => (
        <a
            href={redSocial.url}
            key={redSocial.nombre}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={redSocial.nombre}
            style={{ "--color-red-programa": redSocial.color }}
        >
            <i className={redSocial.icono} aria-hidden="true"></i>
            <span>{redSocial.nombre}</span>
        </a>
    ));
    const programaEstaEnVivo = estaEnVivo(programa, ahora);
    const proximosProgramas = obtenerProximosProgramas(programas, ahora);

    return (
        <>
            <Header />

            <main
                className="programa-detalle"
                style={{ "--programa-color": programa.colorFondo || "#fce8ef" }}
            >
                <Link to="/" className="programa-detalle__boton-volver">
                    <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                    <span>{t("detalle.volver")}</span>
                </Link>

                <section className="programa-detalle__hero">
                    <div className="programa-detalle__contenido">
                        {rutaLogoPrograma && (
                            <img
                                className="programa-detalle__logo"
                                src={rutaLogoPrograma}
                                alt=""
                            />
                        )}

                        <div className="programa-detalle__datos-hero">
                                {programaEstaEnVivo && (
                                    <p className="programa-detalle__estado">{t("comun.enHorario")}</p>
                                )}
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

                            </div>
                    </div>
                    <img
                        className="programa-detalle__hero-imagen"
                        src={rutaAsset(programa.imagenes.elencoHero || programa.imagenes.elenco)}
                        alt=""
                    />
                </section>

                <section className="programa-detalle__cuerpo">
                    <div className="programa-detalle__principal">
                        <div className="programa-detalle__presentacion">
                            <h1>{programa.nombre}</h1>
                            <p className="programa-detalle__descripcion">
                                {descripcionPrograma}
                            </p>
                            <nav
                                className="programa-detalle__redes programa-detalle__redes--presentacion"
                                aria-label={t("detalle.redes", { programa: programa.nombre })}
                            >
                                {enlacesRedes}
                            </nav>
                        </div>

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
                                        <Link to={`/programas/${proximoPrograma.slug}`}>
                                            <div className="programa-detalle__proximo-visual">
                                                <img
                                                    className="programa-detalle__proximo-imagen"
                                                    src={rutaAsset(proximoPrograma.imagenes.banner)}
                                                    alt=""
                                                    loading="lazy"
                                                />
                                            </div>

                                            <div className="programa-detalle__proximo-pie">
                                                <div>
                                                    <h3>{proximoPrograma.nombre}</h3>

                                                    <p>
                                                        {traducirDia(t, proximoPrograma.diaEmision)}
                                                        {" · "}
                                                        <span className="programa-detalle__proximo-horario">
                                                            {traducirHorario(
                                                                t,
                                                                `${proximoPrograma.inicio} a ${proximoPrograma.fin}`,
                                                            )}
                                                        </span>
                                                    </p>
                                                </div>

                                                <i
                                                    className="fa-solid fa-arrow-right"
                                                    aria-hidden="true"
                                                />
                                            </div>
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        </section>
                    </div>

                    {!cargandoVideos && !errorVideos && videos.length > 0 && (
                        <aside className="programa-detalle__recientes">
                            <h2>
                                <i className="fa-brands fa-youtube" aria-hidden="true"></i>
                                <span>{t("videosRecientes.titulo")}</span>
                            </h2>
                            {videos.map((video) => (
                                <a
                                    key={video.id}
                                    href={video.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <article className="programa-detalle__reciente">
                                        <div className="programa-detalle__miniatura">
                                            <img
                                                src={video.imagen}
                                                alt=""
                                                className="programa-detalle__reciente-imagen"
                                                loading="lazy"
                                            />

                                            <i
                                                className="fa-regular fa-circle-play programa-detalle__reproducir"
                                                aria-hidden="true"
                                            />
                                        </div>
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
