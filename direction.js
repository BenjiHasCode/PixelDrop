const DIRECTION = Object.freeze({
    NORTH:      { dx:  0, dy: -1 },
    NORTH_EAST: { dx:  1, dy: -1 },
    EAST:       { dx:  1, dy:  0 },
    SOUTH_EAST: { dx:  1, dy:  1 },
    SOUTH:      { dx:  0, dy:  1 },
    SOUTH_WEST: { dx: -1, dy:  1 },
    WEST:       { dx: -1, dy:  0 },
    NORTH_WEST: { dx: -1, dy: -1 }
});

function getDirections(type) {
    switch (type) {
        case TYPE.SAND:
            return [
                DIRECTION.SOUTH,
                DIRECTION.SOUTH_WEST,
                DIRECTION.SOUTH_EAST,
            ];
        case TYPE.WATER:
            return [
                DIRECTION.SOUTH,
                DIRECTION.SOUTH_WEST,
                DIRECTION.SOUTH_EAST,
                DIRECTION.WEST,
                DIRECTION.EAST
            ];
        default:
            return [];
    }
}
