import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import obtenerVideos from "../../utils/obtenerVideos";
import "./VideosRecientes.css";

function VideosRecientes() {
    const { t } = useTranslation();
    const [videos, setVideos] = useState([]);

    useEffect(() => {
        let activa = true;

        async function cargarVideos() {
            try {
                const datos = await obtenerVideos();

                if (activa) {
                    setVideos(datos.slice(0, 2));
                }
            } catch (error) {
                console.error("Error al cargar los videos del inicio:", error);
            }
        }

        cargarVideos();

        return () => {
            activa = false;
        };
    }, []);

    if (videos.length === 0) {
        return null;
    }

    return (
        <section className="videos-recientes">
            <h2>
                <i className="fa-brands fa-youtube" aria-hidden="true" />
                {t("videosRecientes.titulo")}
            </h2>

            <div className="videos-recientes__lista">
                {videos.map((video) => (
                    <article
                        className="videos-recientes__tarjeta"
                        key={video.id}
                    >
                        <a
                            className="videos-recientes__enlace"
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <div className="videos-recientes__miniatura">
                                <img
                                className="videos-recientes__imagen"
                                src={video.imagen}
                                alt=""
                                loading="lazy"
                                />
                                <i className="fa-regular fa-circle-play videos-recientes__reproducir" aria-hidden="true" />
                            </div>

                            <h3>{video.titulo}</h3>
                        </a>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default VideosRecientes;
