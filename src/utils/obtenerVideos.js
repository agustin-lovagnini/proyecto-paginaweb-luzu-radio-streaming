import rutaAsset from "./rutaAsset";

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

export default async function obtenerVideos() {
    try {
        return await leerVideos(URL_VIDEOS);
    } catch {
        return await leerVideos(rutaAsset("respaldo-videos-youtube.json"));
    }
}
