const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

//represents the width and height needed to fill the entire screen (if entire map is filled)
let pixelWidth;
let pixelHeight;

//setup canvas
window.addEventListener("load", () => {
    resizeCanvas();
    scaleCanvas(pixelWidth, pixelHeight);
    clearCanvas("black");
    //launch loop
    iterate();
});

//reset canvas
window.addEventListener("resize", () => {
    resizeCanvas();
    scaleCanvas(pixelWidth, pixelHeight);
    clearCanvas("black");
    draw();
});

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    calculatePixelSize(canvas, world.width, world.height);
}

function clearCanvas(color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, world.width, world.height);
}

//find better way, leaves gaps 
function calculatePixelSize(canvas, mapWidth, mapHeight) {
    pixelWidth = canvas.width / mapWidth;
    pixelHeight = canvas.height / mapHeight;
}

function scaleCanvas(pixelWidth, pixelHeight) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(pixelWidth, pixelHeight);
}