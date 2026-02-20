const CONFIG = {
    // Logical resolution
    GAME_WIDTH: 360,
    GAME_HEIGHT: 640,
    
    // Physics
    GRAVITY: 1200,      // Pixels per second squared
    FLAP_IMPULSE: -400, // Pixels per second
    MAX_VELOCITY: 600,
    
    // Entities
    BIRD_WIDTH: 34,
    BIRD_HEIGHT: 24,
    BIRD_START_X: 60,
    BIRD_START_Y: 320,
    
    // Pipes
    PIPE_WIDTH: 52,
    PIPE_SPEED: 150,     // Pixels per second
    PIPE_SPAWN_RATE: 1.5,// Seconds
    PIPE_GAP: 120,
    PIPE_MIN_HEIGHT: 50,
    
    // Ground
    GROUND_HEIGHT: 112,
    GROUND_SPEED: 150,
    
    // Game States
    STATES: {
        START: 0,
        PLAYING: 1,
        GAME_OVER: 2
    }
};

window.CONFIG = CONFIG;
