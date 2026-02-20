class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.startScreenEl = document.getElementById('start-screen');
        
        // Resize logical canvas
        this.canvas.width = CONFIG.GAME_WIDTH;
        this.canvas.height = CONFIG.GAME_HEIGHT;

        this.player = new Player();
        this.pipeManager = new PipeManager();
        this.ui = new UIRenderer(this.ctx);
        this.inputManager = new InputManager();
        
        this.state = CONFIG.STATES.START;
        this.score = 0;
        this.bestScore = 0; // Local best score
        
        this.groundOffsetX = 0;
        
        this.lastTime = 0;
        this.animationFrameId = null;
        
        this.init();
    }

    init() {
        this.inputManager.init(this.canvas);
        this.inputManager.onFlap(this.handleInput.bind(this));
        
        // Start game loop
        this.animationFrameId = requestAnimationFrame(this.gameLoop.bind(this));
    }

    handleInput() {
        if (this.state === CONFIG.STATES.START) {
            this.state = CONFIG.STATES.PLAYING;
            this.player.flap();
        } else if (this.state === CONFIG.STATES.PLAYING) {
            this.player.flap();
        } else if (this.state === CONFIG.STATES.GAME_OVER) {
            this.reset();
            this.state = CONFIG.STATES.PLAYING;
            this.player.flap();
        }
    }

    reset() {
        this.player.reset();
        this.pipeManager.reset();
        this.score = 0;
    }

    incrementScore() {
        this.score++;
    }

    gameOver() {
        this.state = CONFIG.STATES.GAME_OVER;
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
        }
    }

    update(deltaTime) {
        if (this.state === CONFIG.STATES.PLAYING) {
            this.player.update(deltaTime);
            this.pipeManager.update(deltaTime, this.incrementScore.bind(this));
            
            // Move ground
            this.groundOffsetX -= CONFIG.GROUND_SPEED * deltaTime;
            if (this.groundOffsetX <= -CONFIG.GAME_WIDTH) {
                this.groundOffsetX = 0;
            }

            // Check collisions
            if (CollisionSystem.checkCollision(this.player, this.pipeManager.pipes)) {
                this.gameOver();
            }
        }
    }

    renderBackground() {
        // Clear screen with sky color
        this.ctx.fillStyle = '#70c5ce';
        this.ctx.fillRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);
        
        // Draw simple clouds (static for now)
        this.ctx.fillStyle = '#fff';
        this.ctx.beginPath();
        this.ctx.arc(100, 150, 30, 0, Math.PI * 2);
        this.ctx.arc(140, 150, 40, 0, Math.PI * 2);
        this.ctx.arc(180, 150, 30, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.arc(300, 200, 20, 0, Math.PI * 2);
        this.ctx.arc(330, 200, 30, 0, Math.PI * 2);
        this.ctx.arc(360, 200, 20, 0, Math.PI * 2);
        this.ctx.fill();

        // Draw distant city skyline
        this.ctx.fillStyle = '#d8f0eb';
        this.ctx.fillRect(0, CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT - 60, CONFIG.GAME_WIDTH, 60);
    }

    renderGround() {
        const topY = CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT;
        
        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.rect(0, topY, CONFIG.GAME_WIDTH, CONFIG.GROUND_HEIGHT);
        this.ctx.clip(); 

        // Draw ground dirt
        this.ctx.fillStyle = '#ded895';
        this.ctx.fillRect(0, topY, CONFIG.GAME_WIDTH, CONFIG.GROUND_HEIGHT);

        // Draw grass top
        this.ctx.fillStyle = '#73bf2e';
        this.ctx.fillRect(0, topY, CONFIG.GAME_WIDTH, 12);
        
        // Draw grass border line
        this.ctx.fillStyle = '#558022';
        this.ctx.fillRect(0, topY + 12, CONFIG.GAME_WIDTH, 4);

        // Render moving pattern stripes
        this.ctx.strokeStyle = '#c1b876';
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        
        // Start pattern from far enough back to cover scrolling
        const startX = this.groundOffsetX % 40; 
        for (let x = startX; x < CONFIG.GAME_WIDTH + 40; x += 40) {
            this.ctx.moveTo(x + 10, topY + 20);
            this.ctx.lineTo(x - 20, topY + CONFIG.GROUND_HEIGHT);
        }
        this.ctx.stroke();

        this.ctx.restore();
    }

    render() {
        if (this.startScreenEl) {
            const showStart = this.state === CONFIG.STATES.START;
            this.startScreenEl.classList.toggle('is-hidden', !showStart);
        }

        this.renderBackground();
        
        if (this.state === CONFIG.STATES.PLAYING || this.state === CONFIG.STATES.GAME_OVER) {
            this.pipeManager.render(this.ctx);
        }
        
        this.renderGround();
        
        // Render player slightly differently if playing vs game over vs start
        if (this.state === CONFIG.STATES.START) {
            // Hover animation for idle
            const floatY = Math.sin(Date.now() / 200) * 5;
            this.player.y = CONFIG.BIRD_START_Y + floatY;
            this.player.render(this.ctx);
        } else {
            this.player.render(this.ctx);
        }

        this.ui.render(this.state, this.score, this.bestScore);
    }

    gameLoop(now) {
        if (!this.lastTime) {
            this.lastTime = now;
        }

        const deltaTime = (now - this.lastTime) / 1000;
        this.lastTime = now;

        // Cap deltaTime to avoid massive jump if tab paused
        if (deltaTime < 0.1) {
            this.update(deltaTime);
            this.render();
        }

        this.animationFrameId = requestAnimationFrame(this.gameLoop.bind(this));
    }
}

window.Game = Game;
