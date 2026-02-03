class Mouse {
    constructor() {
        this.clicked = false;
        this.radius = document.getElementById("radius").valueAsNumber;
        this.x = 0;
        this.y = 0;
    }

    draw() {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(255,0,0,0.25)"
        ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    update() {
        if (this.clicked) {
            world.placePixels(this.x, this.y, this.radius);
        }
    }
}

canvas.addEventListener("mousedown", (e) => {
    if (e.button == 0) {
        mouse.clicked = true;
    }
});

//translate where mouse has moved to
canvas.addEventListener("mousemove", (e) => {
    const point = translatePoint(e.clientX, e.clientY, canvas.width, canvas.height, world.width, world.height);
    mouse.x = point.x;
    mouse.y = point.y;
});

canvas.addEventListener("mouseup", (e) => {
    if (e.button == 0) {
        mouse.clicked = false;
    }
});


document.getElementById("radius").addEventListener("input", () => {
    mouse.radius = Number(document.getElementById("radius").value);
});

function getCurrentType() {
    return Number(document.getElementById("material").value);
}

function translatePoint(x, y, canvas_width, canvas_height, mapWidth, mapHeight) {
    let widthDif = (canvas_width - mapWidth) / mapWidth;
    let heightDif = (canvas_height - mapHeight) / mapHeight;

    let newX = Math.floor(x / (widthDif + 1));
    let newY = Math.floor(y / (heightDif + 1));
    
    return {
        x: newX, 
        y: newY
    };
}