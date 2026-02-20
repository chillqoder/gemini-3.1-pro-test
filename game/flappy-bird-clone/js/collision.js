class CollisionSystem {
    
    // AABB Collision (Axis-Aligned Bounding Box)
    static checkRectCollision(rect1, rect2) {
        return (
            rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.y + rect1.height > rect2.y
        );
    }

    static checkCollision(player, pipes) {
        // Bird bounding box (slightly smaller for forgiveness)
        const birdHitbox = {
            x: player.x + 4,
            y: player.y + 4,
            width: player.width - 8,
            height: player.height - 8
        };

        // Ground collision
        if (birdHitbox.y + birdHitbox.height >= CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT) {
            return true;
        }

        // Ceiling collision
        if (birdHitbox.y <= 0) {
            return true;
        }

        // Pipe collision
        for (let pipe of pipes) {
            // Top pipe rect
            const topPipeRect = {
                x: pipe.x,
                y: 0,
                width: CONFIG.PIPE_WIDTH,
                height: pipe.gapTop
            };

            // Bottom pipe rect
            const bottomPipeRect = {
                x: pipe.x,
                y: pipe.gapBottom,
                width: CONFIG.PIPE_WIDTH,
                height: CONFIG.GAME_HEIGHT - CONFIG.GROUND_HEIGHT - pipe.gapBottom
            };

            if (this.checkRectCollision(birdHitbox, topPipeRect) || 
                this.checkRectCollision(birdHitbox, bottomPipeRect)) {
                return true;
            }
        }

        return false;
    }
}

window.CollisionSystem = CollisionSystem;
