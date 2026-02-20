class InputManager {
    constructor() {
        this.flapTriggers = [];
        this.boundHandleInput = this.handleInput.bind(this);
    }

    init(canvas) {
        // Prevent multi-trigger by processing event and stopping propagation
        canvas.addEventListener('mousedown', this.boundHandleInput);
        canvas.addEventListener('touchstart', this.boundHandleInput, { passive: false });
        window.addEventListener('keydown', this.boundHandleInput);
    }

    handleInput(e) {
        if (e.type === 'touchstart') {
            e.preventDefault(); // Prevent double firing with mouse events
        }
        if (e.type === 'keydown' && e.code !== 'Space') {
            return;
        }

        // Trigger flap event
        for (let callback of this.flapTriggers) {
            callback();
        }
    }

    onFlap(callback) {
        this.flapTriggers.push(callback);
    }

    clearFlapTriggers() {
        this.flapTriggers = [];
    }
    
    destroy(canvas) {
        canvas.removeEventListener('mousedown', this.boundHandleInput);
        canvas.removeEventListener('touchstart', this.boundHandleInput);
        window.removeEventListener('keydown', this.boundHandleInput);
    }
}

window.InputManager = InputManager;
