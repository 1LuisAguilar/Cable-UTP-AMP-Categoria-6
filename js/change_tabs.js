// Función para intercambiar la imagen principal por la miniatura seleccionada
function toExchangeImage(element) {
    const mainImage = document.getElementById('img_main');
    if (mainImage && element) {
        mainImage.src = element.src;
    }
}