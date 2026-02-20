class UIRenderer {
    constructor(ctx) {
        this.ctx = ctx;
    }

    render(state, score, bestScore) {
        const ctx = this.ctx;
        const cx = CONFIG.GAME_WIDTH / 2;
        const cy = CONFIG.GAME_HEIGHT / 2;

        if (state === CONFIG.STATES.PLAYING) {
            ctx.fillStyle = 'white';
            ctx.font = 'bold 40px Arial';
            ctx.textAlign = 'center';
            ctx.strokeStyle = 'black';
            ctx.lineWidth = 4;
            
            // Text border
            ctx.strokeText(score.toString(), cx, 50);
            ctx.fillText(score.toString(), cx, 50);
        } else if (state === CONFIG.STATES.GAME_OVER) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);
            
            ctx.fillStyle = 'white';
            ctx.font = 'bold 40px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Игра окончена', cx, cy - 40);
            
            ctx.font = 'bold 24px Arial';
            ctx.fillText(`Счёт: ${score}`, cx, cy + 10);
            ctx.fillText(`Рестарт (Клик/Тап/Пробел)`, cx, cy + 60);
        }
    }
}

window.UIRenderer = UIRenderer;
