class PipeManager {
    constructor() {
        this.pipes = [];
        this.spawnTimer = 0;
    }

    reset() {
        this.pipes = [];
        this.spawnTimer = 0;
    }

    update(deltaTime, scoreCallback) {
        this.spawnTimer += deltaTime;
        if (this.spawnTimer >= CONFIG.PIPE_SPAWN_RATE) {
            this.spawn();
            this.spawnTimer = 0;
        }

        for (let i = this.pipes.length - 1; i >= 0; i--) {
            let pipe = this.pipes[i];
            pipe.x -= CONFIG.PIPE_SPEED * deltaTime;

            // Check if passed bird
            if (!pipe.passed && pipe.x + CONFIG.PIPE_WIDTH < CONFIG.BIRD_START_X) {
                pipe.passed = true;
                scoreCallback();
            }

            // Remove if off screen
            if (pipe.x + CONFIG.PIPE_WIDTH < 0) {
                this.pipes.splice(i, 1);
            }
        }
    }

    spawn() {
        // Calculate random gap Y position
        // Ground is at GAME_HEIGHT - GROUND_HEIGHT
        const maxGapY = CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT - CONFIG.PIPE_MIN_HEIGHT - CONFIG.PIPE_GAP;
        const minGapY = CONFIG.PIPE_MIN_HEIGHT;
        const gapY = Math.random() * (maxGapY - minGapY) + minGapY;

        this.pipes.push({
            x: CONFIG.GAME_WIDTH,
            gapTop: gapY,
            gapBottom: gapY + CONFIG.PIPE_GAP,
            passed: false
        });
    }

    render(ctx) {
        ctx.fillStyle = '#2ecc71'; // Green pipe color
        ctx.strokeStyle = '#27ae60';
        ctx.lineWidth = 2;

        for (let pipe of this.pipes) {
            // Top pipe
            const topHeight = pipe.gapTop;
            ctx.fillRect(pipe.x, 0, CONFIG.PIPE_WIDTH, topHeight);
            ctx.strokeRect(pipe.x, 0, CONFIG.PIPE_WIDTH, topHeight);
            
            // Top pipe rim
            ctx.fillRect(pipe.x - 2, topHeight - 20, CONFIG.PIPE_WIDTH + 4, 20);
            ctx.strokeRect(pipe.x - 2, topHeight - 20, CONFIG.PIPE_WIDTH + 4, 20);

            // Bottom pipe
            const bottomY = pipe.gapBottom;
            const bottomHeight = CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT - bottomY;
            ctx.fillRect(pipe.x, bottomY, CONFIG.PIPE_WIDTH, bottomHeight);
            ctx.strokeRect(pipe.x, bottomY, CONFIG.PIPE_WIDTH, bottomHeight);

            // Bottom pipe rim
            ctx.fillRect(pipe.x - 2, bottomY, CONFIG.PIPE_WIDTH + 4, 20);
            ctx.strokeRect(pipe.x - 2, bottomY, CONFIG.PIPE_WIDTH + 4, 20);
        }
    }
}

window.PipeManager = PipeManager;
