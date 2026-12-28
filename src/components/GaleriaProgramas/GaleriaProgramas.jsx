import { Link } from "react-router-dom";
import programasV2 from "../../data/programas-v2";
import rutaAsset from "../../utils/rutaAsset";
import {
    traducirDia,
    traducirHorario,
} from "../../utils/traduccionesProgramas";
import "./GaleriaProgramas.css";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { parsearHora } from "../../utils/estaEnVivo";

const opcionesDias = [
    "todos",
    "lunes",
    "martes",
    "miercoles",
    "jueves",
    "viernes",
    "sabado",
    "on-demand",
];

function GaleriaProgramas() {
    const { t } = useTranslation();
    const [diaSeleccionado, setDiaSeleccionado] = useState("todos");

    const programasFiltrados = programasV2.filter((programa) => {
        if (diaSeleccionado === "todos") {
            return true;
        }

        if (diaSeleccionado === "on-demand") {
            return programa.tipo === "on-demand";
        }

        if (programa.tipo === "on-demand") {
            return false;
        }

        return programa.dias.includes(diaSeleccionado);
    });

    if (diaSeleccionado !== "todos" && diaSeleccionado !== "on-demand") {
        programasFiltrados.sort((a, b) => {
            return parsearHora(a.inicio) - parsearHora(b.inicio);
        });
    }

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
                    alt=""
                />
            </picture>

            <h2 className="galeria-programas__titulo">{t("galeria.titulo")}</h2>

            <div className="galeria-programas__selector">
                <label htmlFor="filtro-programas">
                    {t("galeria.mostrarProgramas")}
                </label>

                <select
                    id="filtro-programas"
                    value={diaSeleccionado}
                    onChange={(evento) => setDiaSeleccionado(evento.target.value)}
                >
                    {opcionesDias.map((dia) => (
                        <option key={dia} value={dia}>
                            {dia === "todos"
                                ? t("galeria.todosProgramas")
                                : dia === "on-demand"
                                    ? t("galeria.onDemand")
                                    : traducirDia(t, dia)}
                        </option>
                    ))}

                </select>
            </div>

            <ul className="galeria-programas__filtros">
                {opcionesDias.map((dia) => (
                    <li key={dia}>
                        <button
                            type="button"
                            aria-pressed={diaSeleccionado === dia}
                            onClick={() => setDiaSeleccionado(dia)}
                        >
                            {dia === "todos"
                                ? t("galeria.todos")
                                : dia === "on-demand"
                                    ? t("galeria.onDemand")
                                    : traducirDia(t, dia)}
                        </button>
                    </li>
                ))}
            </ul>

            {programasFiltrados.length === 0 && (
                <p className="galeria-programas__sin-resultados" role="status">
                    {t("galeria.sinProgramas")}
                </p>
            )}

            <div className="galeria-programas__lista">
                {programasFiltrados.map((programa) => (
                    <article className="galeria-programas__programa" key={programa.id}>
                        <Link to={`/programas/${programa.slug}`}>
                            <img
                                className="galeria-programas__imagen"
                                src={rutaAsset(programa.imagenes.banner)}
                                alt={programa.nombre}
                                loading="lazy"
                            />

                            { }
                            <div className="galeria-programas__superpuesta">
                                <p className="galeria-programas__texto">
                                    {programa.tipo === "on-demand" ? (
                                        <span>{t("comun.onDemand")}</span>
                                    ) : (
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
                                                {traducirHorario(
                                                    t,
                                                    `${programa.inicio} a ${programa.fin}`,
                                                )}
                                            </span>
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
