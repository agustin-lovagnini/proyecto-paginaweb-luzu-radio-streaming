import { readFile, writeFile } from "node:fs/promises";

const claveApi = process.env.YOUTUBE_API_KEY;
const claveSupabase = process.env.SUPABASE_SECRET_KEY;
const urlSupabase = "https://axcquvcuucrinziqvsgn.supabase.co";

if (!claveApi) {
    throw new Error("Falta configurar YOUTUBE_API_KEY");
}

if (!claveSupabase) {
    throw new Error("Falta configurar SUPABASE_SECRET_KEY");
}

const urlArchivoSupabase = new URL(
    "/storage/v1/object/authenticated/videos-luzu/videos-luzu.json",
    urlSupabase
);

const respuestaArchivo = await fetch(urlArchivoSupabase, {
    headers: {
        apikey: claveSupabase,
    },
    signal: AbortSignal.timeout(10000),
});

if (!respuestaArchivo.ok) {
    throw new Error(
        `No se pudo leer el archivo de Supabase. Código HTTP: ${respuestaArchivo.status}`
    );
}

const contenidoSupabase = await respuestaArchivo.text();

// Preparamos la consulta para encontrar la lista de subidas del canal.
const urlCanal = new URL(
    "https://www.googleapis.com/youtube/v3/channels"
);

urlCanal.searchParams.set("part", "contentDetails");
urlCanal.searchParams.set("forHandle", "luzutv");

// Enviamos la clave en el encabezado y esperamos hasta 10 segundos.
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

// Convertimos la respuesta JSON en datos que JavaScript puede usar.
const datosCanal = await respuestaCanal.json();

// ?. evita un error si falta alguno de los datos en la respuesta.
const idListaVideos =
    datosCanal.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

if (!idListaVideos) {
    throw new Error("No se encontró la lista de videos del canal");
}

// Pedimos hasta 16 elementos de la lista de subidas.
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

// Transformamos cada resultado y conservamos solo los datos que usará la web.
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

// Descartamos los videos que no tienen ID, título o miniatura.
const videosValidos = videos.filter((video) => {
    return video.id && video.titulo && video.imagen;
});

if (videosValidos.length === 0) {
    throw new Error("No se obtuvieron videos válidos. Se conserva la lista anterior.");
}

// Resolvemos la ubicación del archivo a partir de la ubicación de este script.
const rutaArchivo = new URL("../public/respaldo-videos-youtube.json", import.meta.url);


const contenidoNuevo = JSON.stringify(videosValidos, null, 2);
let contenidoAnterior = "";

// Leemos la lista anterior para poder compararla con la nueva.
try {
    contenidoAnterior = await readFile(rutaArchivo, "utf8");
} catch (error) {
    if (error.code !== "ENOENT") {
        throw error;
    }
}

// Solo creamos o reemplazamos el archivo cuando el contenido es diferente.
if (contenidoAnterior !== contenidoNuevo) {
    await writeFile(rutaArchivo, contenidoNuevo, "utf8");
    console.log("Lista de videos actualizada.");
} else {
    console.log("La lista de videos no cambió.");
}

if (contenidoSupabase !== contenidoNuevo) {
    const urlSubida = new URL(
        "/storage/v1/object/videos-luzu/videos-luzu.json",
        urlSupabase
    );
    const respuestaSubida = await fetch(urlSubida, {
        method: "POST",
        headers: {
            apikey: claveSupabase,
            "Content-Type": "application/json",
            "x-upsert": "true",
        },
        body: contenidoNuevo,
        signal: AbortSignal.timeout(10000),
    });

    if (!respuestaSubida.ok) {
        throw new Error(
            `No se pudo actualizar Supabase. Código HTTP: ${respuestaSubida.status}`
        );
    }

    console.log("Lista de Supabase actualizada.");
} else {
    console.log("La lista de Supabase no cambió.");
}
