// Dibujar QR
ctx.drawImage(
    canvasQR,
    padding,
    padding
);

// Texto del centro
const textoCentro = "SCAN";

// Tamaño del cuadro blanco
const tamaño = 80;

// Posición centrada
const x =
(nuevoCanvas.width - tamaño) / 2;

const y =
(nuevoCanvas.height - tamaño) / 2;

// Fondo blanco para el texto
ctx.fillStyle = "white";

ctx.fillRect(
    x - 10,
    y - 10,
    tamaño + 20,
    tamaño + 20
);

// Configurar texto
ctx.fillStyle = "#000000";

ctx.font =
"bold 18px Arial";

ctx.textAlign = "center";

ctx.textBaseline = "middle";

// Dibujar texto
ctx.fillText(
    textoCentro,
    nuevoCanvas.width / 2,
    nuevoCanvas.height / 2
);