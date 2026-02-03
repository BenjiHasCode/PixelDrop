const TYPE = Object.freeze({
    NONE: 0,
    SAND: 1,
    WATER: 2,
    WOOD: 3,
    SMOKE: 4
});

function getTypeColor(type) {
    switch (type) {
        case TYPE.SAND:
            return "rgb(255, 200, 0)";
        case TYPE.WATER:
            return "rgb(0, 255, 255)";
        case TYPE.WOOD:
            return "rgb(150, 100, 50)";
        case TYPE.SMOKE:
            return "rgb(220, 220, 220)";
        default:
            return "rgb(225, 0, 255)";
    }
}

function getTypeDirections(type) {
    switch (type) {
        case TYPE.SAND:
            return [DIRECTION.SOUTH, DIRECTION.SOUTH_WEST, DIRECTION.SOUTH_EAST];
        case TYPE.WATER:
            return [DIRECTION.SOUTH, DIRECTION.SOUTH_WEST, DIRECTION.SOUTH_EAST, DIRECTION.EAST, DIRECTION.WEST];
        case TYPE.SMOKE:
            return [DIRECTION.NORTH, DIRECTION.NORTH_WEST, DIRECTION.NORTH_EAST, DIRECTION.EAST, DIRECTION.WEST];
        default:
            return [];
    }
}

function getTypeMass(type) {
    switch (type) {
        case TYPE.SAND:
            return 2;
        case TYPE.WATER:
            return 1;
        case TYPE.WOOD:
            return Infinity;
        case TYPE.SMOKE:
            return -1;
    }
}

function getTypeModifier(type) {
    switch (type) {
        case TYPE.SMOKE:
            return 200;
        default:
            return 0;
    }
}

const UPDATE = {
    [TYPE.SAND]: updatePixel,
    [TYPE.WATER]: updatePixel,
    [TYPE.WOOD]: () => {},
    [TYPE.SMOKE]: updateSmoke

};

function updatePixel(world, x, y) {
    const cell = world.get(x, y);
    const directions = shuffle(getTypeDirections(cell));
    const occupied = [];

    // check if direction is empty and move to
    for (dir of directions) {
        const query = world.queryNeighbor(x, y, dir);

        if (query.status == STATUS.EMPTY) {
            world.swap(x, y, query.x, query.y);
            return true;
        } else if (query.status == STATUS.OCCUPIED) {
            occupied.push(query);
        }
    }

    // if not moved check if mass allows for a swap
    for (query of occupied) {
        if (getTypeMass(query.cell) < getTypeMass(cell)) {
            world.swap(x, y, query.x, query.y);
            return true;
        }
    }
    return false;
}

function updateSmoke(world, x, y) {
    world.modifier[world.index(x, y)]--;

    if (world.getModifier(x, y) <= 0) {
        world.set(x, y, TYPE.NONE);
        world.setModifier(getTypeModifier(TYPE.NONE));
    }

    const updated = updatePixel(world, x, y);

    if (!updated) {
        const directions = shuffle(getTypeDirections(world.get(x, y)));

        for (dir of directions) {
            const query = world.queryNeighbor(x, y, dir);

            if (query.status != STATUS.OCCUPIED) continue;
            if (query.cell != TYPE.SMOKE) continue;

            if (world.getModifier(x, y) > world.getModifier(query.x, query.y)) {
                world.swap(x, y, query.x, query.y);
                return true;
            }
        }
    }

    return true;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}