class Player {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = CONFIG.BIRD_START_X;
        this.y = CONFIG.BIRD_START_Y;
        this.width = CONFIG.BIRD_WIDTH;
        this.height = CONFIG.BIRD_HEIGHT;
        this.velocityY = 0;
        this.rotation = 0;
    }

    flap() {
        this.velocityY = CONFIG.FLAP_IMPULSE;
    }

    update(deltaTime) {
        // Apply gravity
        this.velocityY += CONFIG.GRAVITY * deltaTime;
        
        // Clamp velocity
        if (this.velocityY > CONFIG.MAX_VELOCITY) {
            this.velocityY = CONFIG.MAX_VELOCITY;
        }

        // Apply velocity to position
        this.y += this.velocityY * deltaTime;

        // Calculate rotation based on velocity
        // Max up rotation -25 deg, max down 90 deg
        if (this.velocityY < 0) {
            this.rotation = -25 * Math.PI / 180;
        } else {
            // Lerp to point down as we fall
            this.rotation += 150 * Math.PI / 180 * deltaTime;
            if (this.rotation > 90 * Math.PI / 180) {
                this.rotation = 90 * Math.PI / 180;
            }
        }
    }

    render(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation);
        
        // Placeholder bird (Yellow rectangle with a dot for eye)
        ctx.fillStyle = '#f4d03f';
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        
        // Eye
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(this.width / 2 - 8, -this.height / 2 + 6, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Wing
        ctx.fillStyle = '#fff';
        ctx.fillRect(-this.width / 2 + 4, - 2, 12, 8);
        
        // Beak
        ctx.fillStyle = '#e67e22';
        ctx.fillRect(this.width / 2 - 2, -this.height / 2 + 10, 8, 6);

        ctx.restore();
    }
}

window.Player = Player;
