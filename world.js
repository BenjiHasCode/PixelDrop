class World {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.grid = new Uint8Array(width * height);
        this.modifier = new Uint8Array(width * height); // modifier like smoke saturation, fire "health" or something like that
        this.active = new Set();
    }

    update() {
        const nextActive = new Set();

        for (const idx of this.active) {
            const x = idx % this.width;
            const y = Math.floor(idx / this.width);

            const type = this.grid[idx];
            if (type === TYPE.NONE) continue;

            const moved = UPDATE[type]?.(this, x, y);

            if (moved) {
                nextActive.add(idx);
                this.addNeighborsTo(nextActive, x, y);
            }
        }

        this.active = nextActive;
    }

    draw() {
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const type = this.get(x, y);

                if (type != TYPE.NONE) {
                    ctx.fillStyle = getTypeColor(type);
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        }
    }


    index(x, y) {
        return y * this.width + x;
    }

    get(x, y) {
        return this.grid[this.index(x, y)];
    }

    getModifier(x, y) {
        return this.modifier[this.index(x, y)];
    }

    set(x, y, value) {
        this.grid[this.index(x, y)] = value;
    }

    setModifier(x, y, value) {
        this.modifier[this.index(x, y)] = value;
    }

    placePixels(cx, cy, radius) {
        const type = getCurrentType();

        for (let dy = -radius; dy <= radius; dy++) {
            const y = cy + dy;
            if (y < 0 || y >= this.height) continue;

            const span = Math.floor(Math.sqrt(radius * radius - dy * dy));

            for (let dx = -span; dx <= span; dx++) {
                const x = cx + dx;
                if (x < 0 || x >= this.width) continue;

                this.set(x, y, type);
                this.addNeighborsTo(this.active, x, y);
                this.active.add(this.index(x, y));
            }
        }
    }

    inBounds(x, y) {
        return (
            x >= 0 &&
            y >= 0 &&
            x < this.width &&
            y < this.height
        );
    }

    queryNeighbor(x, y, direction) {
        const { dx, dy } = direction;
        const nx = x + dx;
        const ny = y + dy;

        if (!this.inBounds(nx, ny)) {
            return { status: STATUS.OUT_OF_BOUNDS, x: nx, y: ny };
        }

        const cell = this.get(nx, ny);

        if (cell === TYPE.NONE) {
            return { status: STATUS.EMPTY, x: nx, y: ny };
        }

        return { status: STATUS.OCCUPIED, x: nx, y: ny, cell };
    }


    addNeighborsTo(set, x, y) {
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const nx = x + dx;
                const ny = y + dy;
                if (this.inBounds(nx, ny)) {
                    set.add(this.index(nx, ny));
                }
            }
        }
    }

    swap(x1, y1, x2, y2) {
        const i1 = this.index(x1, y1);
        const i2 = this.index(x2, y2);

        // swap type grid
        const tmp = this.grid[i1];
        this.grid[i1] = this.grid[i2];
        this.grid[i2] = tmp;

        // swap modifier grid
        const m_tmp = this.modifier[i1];
        this.modifier[i1] = this.modifier[i2];
        this.modifier[i2] = m_tmp;
    }

    isEmpty(x, y) {
        return this.get(x, y) === TYPE.NONE;
    }
}



