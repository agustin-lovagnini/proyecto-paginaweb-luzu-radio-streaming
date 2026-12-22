function elegirVideosAleatorios(videos) {
    if (videos.length <= 1) {
        return videos;
    }

    const primeraPosicion = Math.floor(Math.random() * videos.length);
    const primerVideo = videos[primeraPosicion];

    const restantes = videos.filter((video, posicion) => {
        return posicion !== primeraPosicion;
    });

    const segundaPosicion = Math.floor(Math.random() * restantes.length);
    const segundoVideo = restantes[segundaPosicion];
    return [primerVideo, segundoVideo];
}

export default elegirVideosAleatorios;