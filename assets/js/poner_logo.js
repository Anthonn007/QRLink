const logo = new Image();

logo.src = "logo.png";

logo.onload = function(){

    // Dibujar el QR
    ctx.drawImage(
        canvasQR,
        padding,
        padding
    );

    // Tamaño del logo
    const tamañoLogo = 70;

    const x =
    (nuevoCanvas.width - tamañoLogo)/2;

    const y =
    (nuevoCanvas.height - tamañoLogo)/2;

    // Fondo blanco
    ctx.fillStyle="white";

    ctx.fillRect(
        x-8,
        y-8,
        tamañoLogo+16,
        tamañoLogo+16
    );

    // Bordes redondeados (opcional)
    ctx.strokeStyle="#ffffff";
    ctx.lineWidth=5;

    // Dibujar el logo
    ctx.drawImage(
        logo,
        x,
        y,
        tamañoLogo,
        tamañoLogo
    );

    const enlace =
    document.createElement("a");

    enlace.download =
    nombre + ".png";

    enlace.href =
    nuevoCanvas.toDataURL("image/png");

    enlace.click();

};


// ===================================================================================

const logo = new Image();

logo.src = "logo.png";

logo.onload = function(){

    // Fondo blanco
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(
        0,
        0,
        nuevoCanvas.width,
        nuevoCanvas.height
    );

    // QR
    ctx.drawImage(
        canvasQR,
        padding,
        padding
    );

    const tamañoLogo = 70;

    const x = (nuevoCanvas.width - tamañoLogo) / 2;
    const y = (nuevoCanvas.height - tamañoLogo) / 2;

    // Fondo blanco detrás del logo
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(
        x - 8,
        y - 8,
        tamañoLogo + 16,
        tamañoLogo + 16
    );

    // Logo
    ctx.drawImage(
        logo,
        x,
        y,
        tamañoLogo,
        tamañoLogo
    );

    // Descargar
    const enlace = document.createElement("a");
    enlace.download = nombre + ".png";
    enlace.href = nuevoCanvas.toDataURL("image/png");
    enlace.click();

};


// Para mejorar el QR

new QRCode(qrContainer, {
    text: texto,
    width: 250,
    height: 250,
    correctLevel: QRCode.CorrectLevel.H
});