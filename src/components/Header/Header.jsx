import { useState } from "react";
import { Link } from "react-router-dom";
import redesSociales from "../../data/redesSociales";
import rutaAsset from "../../utils/rutaAsset";
import BotonVivo from "../BotonVivo";
import "./Header.css";
import { useTranslation } from "react-i18next";

function Header() {
    const { t, i18n } = useTranslation();

    const [menuAbierto, cambiarMenuAbierto] = useState(false);

    const redesHeader = redesSociales.filter((redSocial) =>
        redSocial.mostrarEn.includes("header"),
    );

    return (
        <header className="encabezado-sitio">
            <Link to="/" className="encabezado-sitio__logo">
                <img src={rutaAsset("img/logos/logo-header.webp")} alt="Luzu TV" />
            </Link>

            <button
                type="button"
                className="encabezado-sitio__boton-menu"
                aria-label={t(menuAbierto ? "comun.cerrarMenu" : "comun.abrirMenu")}
                aria-expanded={menuAbierto}
                onClick={() => cambiarMenuAbierto(!menuAbierto)}
            >
                <i
                    className={`fa-solid ${menuAbierto ? "fa-xmark" : "fa-bars"}`}
                    aria-hidden="true"
                />
            </button>

            <nav
                className={`encabezado-sitio__menu ${menuAbierto ? "encabezado-sitio__menu--abierto" : ""}`}
                aria-label={t("comun.redesSociales")}
            >

                <a
                    href="https://www.youtube.com/channel/UCTHaNTsP7hsVgBxARZTuajw/live"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="encabezado-sitio__boton-vivo"
                >
                    <span className="fa fa-circle" aria-hidden="true"></span>
                    <span>{t("comun.enVivo")}</span>
                </a>

                <div
                    className="encabezado-sitio__idiomas"
                    role="group"
                    aria-label={t("idiomas.selector")}
                >
                    <button
                        type="button"
                        aria-label={t("idiomas.es")}
                        lang="es"
                        onClick={() => {
                            i18n.changeLanguage("es");
                            localStorage.setItem("idioma", "es");
                        }}
                        aria-pressed={i18n.resolvedLanguage === "es"}
                    >
                        ES
                    </button>
                    <button
                        type="button"
                        aria-label={t("idiomas.en")}
                        lang="en"
                        onClick={() => {
                            i18n.changeLanguage("en");
                            localStorage.setItem("idioma", "en");
                        }}
                        aria-pressed={i18n.resolvedLanguage === "en"}
                    >
                        EN
                    </button>
                    <button
                        type="button"
                        aria-label={t("idiomas.pt")}
                        lang="pt"
                        onClick={() => {
                            i18n.changeLanguage("pt");
                            localStorage.setItem("idioma", "pt");
                        }}
                        aria-pressed={i18n.resolvedLanguage === "pt"}
                    >
                        PT
                    </button>
                </div>
                <ul className="encabezado-sitio__redes">
                    {redesHeader.map((redSocial) => (
                        <li key={redSocial.nombre}>
                            <a
                                href={redSocial.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={redSocial.nombre}
                                style={{ "--color-red-social": redSocial.color }}
                            >
                                <i className={redSocial.icono} aria-hidden="true"></i>
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    href="https://luzutv.shop/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="encabezado-sitio__tienda"
                >
                    <img
                        src={rutaAsset("img/logos/diseno-tienda.webp")}
                        alt={t("comun.tienda")}
                        loading="lazy"
                    />
                </a>
            </nav>

            <BotonVivo />
        </header>
    );
}

export default Header;
