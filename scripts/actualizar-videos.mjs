import { readFile, writeFile } from "node:fs/promises";

const claveApi = process.env.YOUTUBE_API_KEY;

if (!claveApi) {
    throw new Error("Falta configurar YOUTUBE_API_KEY");
}

const urlCanal = new URL(
    "https://www.googleapis.com/youtube/v3/channels"
);

urlCanal.searchParams.set("part", "contentDetails");
urlCanal.searchParams.set("forHandle", "luzutv");

const respuestaCanal = await fetch(urlCanal, {
    headers: {
        "x-goog-api-key": claveApi,
    },
    signal: AbortSignal.timeout(10000),
});

if (!respuestaCanal.ok) {
    throw new Error(
        `No se pudo consultar el canal. Código HTTP: ${respuestaCanal.status}`
    );
}

const datosCanal = await respuestaCanal.json();

const idListaVideos =
    datosCanal.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

if (!idListaVideos) {
    throw new Error("No se encontró la lista de videos del canal");
}

const urlVideos = new URL(
    "https://www.googleapis.com/youtube/v3/playlistItems"
);

urlVideos.searchParams.set("part", "snippet");
urlVideos.searchParams.set("playlistId", idListaVideos);
urlVideos.searchParams.set("maxResults", "16");


const respuestaVideos = await fetch(urlVideos, {
    headers: {
        "x-goog-api-key": claveApi,
    },
    signal: AbortSignal.timeout(10000),
});

if (!respuestaVideos.ok) {
    throw new Error(
        `No se pudieron consultar los videos. Código HTTP: ${respuestaVideos.status}`
    );
}

const datosVideos = await respuestaVideos.json();

const videos = (datosVideos.items || []).map((elemento) => {
    const idVideo = elemento.snippet?.resourceId?.videoId;
    return {
        id: idVideo,
        titulo: elemento.snippet?.title,
        imagen: elemento.snippet?.thumbnails?.high?.url
        || elemento.snippet?.thumbnails?.medium?.url
        || elemento.snippet?.thumbnails?.default?.url,
        url: `https://www.youtube.com/watch?v=${idVideo}`,
    };
});

const videosValidos = videos.filter((video) => {
    return video.id && video.titulo && video.imagen;
});

if (videosValidos.length === 0) {
    throw new Error("No se obtuvieron videos válidos. Se conserva la lista anterior.");
}

const rutaArchivo = new URL("../public/videos-luzu.json", import.meta.url);