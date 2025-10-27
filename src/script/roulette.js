
console.log("ruleta");

// Lista de opciones que aparecerán en la ruleta
const options = [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26]

    const OptionsReds = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    const OptionsBlacks = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];

var startAngle = 0;                   // Ángulo inicial de la ruleta
var arc = Math.PI / (options.length / 2); // Tamaño del ángulo de cada segmento
var spinTimeout = null;               // Referencia al temporizador del giro

// Variables para controlar la animación del giro
var spinArcStart = 10;
var spinTime = 0;
var spinTimeTotal = 0;

var ctx; // Contexto del canvas (donde se dibuja)


// Al hacer clic en el botón con id="spin", se llama a la función spin()
document.getElementById("spin").addEventListener("click", spin);


// Convierte un valor de byte (0–255) a su representación hexadecimal (00–FF)
function byte2Hex(n) {
    var nybHexString = "0123456789ABCDEF";
    return String(nybHexString.substr((n >> 4) & 0x0F, 1)) +
        nybHexString.substr(n & 0x0F, 1);
}

// Convierte valores RGB (rojo, verde, azul) a formato hexadecimal CSS (#RRGGBB)
function RGB2Color(r, g, b) {
    return '#' + byte2Hex(r) + byte2Hex(g) + byte2Hex(b);
}

// Genera colores diferentes para cada sección de la ruleta usando una función seno
function getColor(item, maxitem) {
    var phase = 0;
    var center = 128; // valor medio de color
    var width = 127;  // amplitud del color
    var frequency = Math.PI * 2 / maxitem;

    // Calcula valores RGB en base a senos para variar suavemente los tonos
    red = Math.sin(frequency * item + 2 + phase) * width + center;
    green = Math.sin(frequency * item + 0 + phase) * width + center;
    blue = Math.sin(frequency * item + 4 + phase) * width + center;

    return RGB2Color(red, green, blue);
}


function drawRouletteWheel() {
    var canvas = document.getElementById("canvas");

    // Solo si el navegador soporta canvas
    if (canvas.getContext) {
        // Radios de los círculos concéntricos de la ruleta
        var outsideRadius = 200;
        var textRadius = 160;
        var insideRadius = 125;

        ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, 500, 500); // Limpia el canvas antes de redibujar

        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.font = 'bold 12px Helvetica, Arial';

        // Dibuja cada segmento (opción) de la ruleta
        for (var i = 0; i < options.length; i++) {
            var angle = startAngle + i * arc; // Ángulo de inicio del segmento
            
            console.log(options[i]);

            if(OptionsReds.includes(options[i])){
                ctx.fillStyle = "red";
            } else if (OptionsBlacks.includes(options[i])){
                ctx.fillStyle = "black";
            } else {
                ctx.fillStyle = "green";
            }


            // Dibuja el arco externo e interno del segmento
            ctx.beginPath();
            ctx.arc(250, 250, outsideRadius, angle, angle + arc, false);
            ctx.arc(250, 250, insideRadius, angle + arc, angle, true);
            ctx.stroke();
            ctx.fill();

            // Dibuja el texto de la opción en el segmento
            ctx.save();
            ctx.shadowOffsetX = -1;
            ctx.shadowOffsetY = -1;
            ctx.shadowBlur = 0;
            ctx.shadowColor = "rgb(220,220,220)";
            ctx.fillStyle = "black";

            // Calcula la posición del texto
            ctx.translate(
                250 + Math.cos(angle + arc / 2) * textRadius,
                250 + Math.sin(angle + arc / 2) * textRadius
            );

            // Rota el texto para que quede alineado
            ctx.rotate(angle + arc / 2 + Math.PI / 2);
            var text = options[i];

            ctx.fillText(text, -ctx.measureText(text).width / 2, 0);
            ctx.restore();
        }

        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(250, 250 - outsideRadius +25, 8, 0, 2 * Math.PI); // bola blanca de radio 8
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "black"; // opcional: borde negro
        ctx.stroke();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.moveTo(250 - 4, 250 - (outsideRadius + 5));
        ctx.lineTo(250 + 4, 250 - (outsideRadius + 5));
        ctx.lineTo(250 + 4, 250 - (outsideRadius - 5));
        ctx.lineTo(250 + 9, 250 - (outsideRadius - 5));
        ctx.lineTo(250 + 0, 250 - (outsideRadius - 13));
        ctx.lineTo(250 - 9, 250 - (outsideRadius - 5));
        ctx.lineTo(250 - 4, 250 - (outsideRadius - 5));
        ctx.lineTo(250 - 4, 250 - (outsideRadius + 5));
        //ctx.fill();

    }
}


function spin() {
    // Determina la velocidad inicial aleatoria (entre 10 y 20 grados)
    spinAngleStart = Math.random() * 10 + 10;

    spinTime = 0;
    // Determina la duración total del giro entre 3 y 7 segundos (en ms)
    spinTimeTotal = Math.random() * 3 + 6 * 1000;

    rotateWheel(); // Inicia la animación del giro
}


function rotateWheel() {
    spinTime += 30; // Avanza el tiempo en 30 ms

    // Si ya se cumplió el tiempo total, se detiene
    if (spinTime >= spinTimeTotal) {
        stopRotateWheel();
        return;
    }

    // Calcula el ángulo actual de rotación aplicando la desaceleración
    var spinAngle = spinAngleStart - easeOut(spinTime, 0, spinAngleStart, spinTimeTotal);
    startAngle += (spinAngle * Math.PI / 180);

    // Redibuja la ruleta con el nuevo ángulo
    drawRouletteWheel();

    // Repite cada 30 ms (crea la animación)
    spinTimeout = setTimeout('rotateWheel()', 30);
}


function stopRotateWheel() {
    clearTimeout(spinTimeout);

    // Calcula en qué posición se detuvo la ruleta
    var degrees = startAngle * 180 / Math.PI + 90;
    var arcd = arc * 180 / Math.PI;
    var index = Math.floor((360 - degrees % 360) / arcd);

    // Muestra el resultado en el centro del canvas
    ctx.save();
    ctx.font = 'bold 30px Helvetica, Arial';
    var text = options[index];
    ctx.fillText(text, 250 - ctx.measureText(text).width / 2, 250 + 10);

    rollingTheRoulette(text);

    ctx.restore();
}


// Suaviza el frenado de la animación (comienza rápido y se detiene lentamente)
function easeOut(t, b, c, d) {
    var ts = (t /= d) * t; // tiempo al cuadrado
    var tc = ts * t;       // tiempo al cubo
    return b + c * (tc + -3 * ts + 3 * t);
}


drawRouletteWheel();
