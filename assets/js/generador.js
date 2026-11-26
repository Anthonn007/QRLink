const qrContainer = document.getElementById("qrcode");
const btnDescargar = document.getElementById("descargar");
const generar = document.getElementById("generar");

let canvasQR = null;

generar.onclick=function(){
    const texto = document.getElementById("texto").value.trim();

    if(texto === ""){
        alert("Ingresa un enlace.");
        return;
    }

    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: texto,
        width: 250,
        height: 250
    });

    setTimeout(() => {
        canvasQR = qrContainer.querySelector("canvas");

        btnDescargar.style.display="block";
    }, 100);

};

btnDescargar.onclick = function(){
    if(!canvasQR) return;

    const nombre = document.getElementById("nombre").value.trim() || "codigoQR";

    // Espacio blanco alrededor del QR
    const padding = 30;
    const nuevoCanvas = document.createElement("canvas");

    nuevoCanvas.width = canvasQR.width + padding * 2;
    nuevoCanvas.height = canvasQR.height + padding * 2;

    const ctx = nuevoCanvas.getContext("2d");

    // Fondo blanco
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(
        0,
        0,
        nuevoCanvas.width,
        nuevoCanvas.height
    );

    // Dibujar el QR centrado
    ctx.drawImage(
        canvasQR,
        padding,
        padding
    );

    const enlace = document.createElement("a");

    enlace.download = nombre + ".png";
    enlace.href = nuevoCanvas.toDataURL("image/png");
    enlace.click();
};

const input = document.getElementById("imagenQR");

input.addEventListener("change", function(e){

    const archivo = e.target.files[0];

    if(!archivo) return;

    const img = new Image();

    img.onload = function(){

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = img.width;
        canvas.height = img.height;

        ctx.drawImage(
            img,
            0,
            0
        );

        const datos = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        );

        const codigo = jsQR(
            datos.data,
            canvas.width,
            canvas.height
        );

        if(codigo){
            document.getElementById("resultado").value = codigo.data;

            btnCopiar.style.display="block";
        }
        
        else{
            btnCopiar.style.display="none";

            alert("No se encontró un QR.");
        }

    };

    img.src = URL.createObjectURL(archivo);
});

const btnCopiar = document.getElementById("copiarLink");

btnCopiar.onclick = function(){
    const texto = document.getElementById("resultado").value;

    if(texto === "") return;

    navigator.clipboard.writeText(texto).then(() => {
        btnCopiar.innerHTML = "Copiado";

        setTimeout(() => {
            btnCopiar.innerHTML = "Copiar enlace";
        }, 1500);
    });
};