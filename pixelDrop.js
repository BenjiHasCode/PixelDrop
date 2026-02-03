const world = new World(160, 90);
const mouse = new Mouse();

function iterate() {
    mouse.update();
    world.update();
    draw();
    requestAnimationFrame(iterate);
}

function draw() {
    clearCanvas("black");
    world.draw();
    mouse.draw();    
}

window.addEventListener("load", iterate);
