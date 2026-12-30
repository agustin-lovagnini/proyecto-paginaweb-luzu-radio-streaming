function elegirVideosAleatorios(videos, cantidad = 2) {
    const disponibles = [...videos];
    const seleccionados = [];

    while (
        seleccionados.length < cantidad &&
        disponibles.length > 0
    ) {
        const posicion = Math.floor(
            Math.random() * disponibles.length
        );

        const [video] = disponibles.splice(posicion, 1);

        seleccionados.push(video);
    }

    return seleccionados;
}

export default elegirVideosAleatorios;