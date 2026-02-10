/**
 * Configuration and Constants
 * Extracted from frame-by-frame analysis of original gameplay footage
 */

// Grid dimensions (OBSERVED: 13x11 tiles in gameplay footage)
export const GRID_W = 13;
export const GRID_H = 11;

// Sprite/Tile size - using upscaled 64x64 sprites
export const TILE_SIZE = 64;  // Was 32, now 64 after upscaling
export const SPRITE_SCALE = 1; // Scale factor for rendering

// Game area dimensions
export const GAME_WIDTH = GRID_W * TILE_SIZE;
export const GAME_HEIGHT = GRID_H * TILE_SIZE;

// Sidebar width (from UI analysis)
export const SIDEBAR_WIDTH = 120;

// Game timing constants (estimated from frame analysis)
export const TIMING = {
  BOMB_FUSE: 180,           // 3 seconds @ 60fps
  EXPLOSION_DURATION: 60,   // 1 second @ 60fps
  INVULNERABILITY: 120,     // 2 seconds after hit
  RESPAWN: 180,            // 3 seconds
  MOVEMENT_DELAY_BASE: 12   // frames between moves
};

// Player stats
export const PLAYER = {
  MAX_HEALTH: 3,
  MAX_BOMBS: 1,
  BASE_RANGE: 2,
  MAX_RANGE: 6,
  BASE_SPEED: 0.08
};

// Tile types
export const TILE = {
  FLOOR: 0,
  WALL: 1,      // Gray - indestructible
  BLOCK: 2,     // Blue - destructible
  BOMB: 3,
  EXPLOSION: 4
};

// Colors (sampled from frames)
export const COLORS = {
  FLOOR: '#c4a574',
  WALL: '#808080',
  WALL_LIGHT: '#a0a0a0',
  WALL_DARK: '#606060',
  BLOCK: '#0088cc',
  BLOCK_LIGHT: '#00aadd',
  BLOCK_DARK: '#0066aa',
  PLAYER_BLUE: '#0088ff',
  PLAYER_RED: '#ff0000',
  EXPLOSION: '#00ffff',
  HEART: '#ff0000',
  SIDEBAR: '#6a8a9a'
};

// Input keys
export const KEYS = {
  UP: ['ArrowUp', 'w', 'W'],
  DOWN: ['ArrowDown', 's', 'S'],
  LEFT: ['ArrowLeft', 'a', 'A'],
  RIGHT: ['ArrowRight', 'd', 'D'],
  BOMB: [' ', 'Spacebar'],
  CHAT: ['Enter']
};

// Power-up types
export const POWERUP_TYPES = {
  LIGHTNING: 'lightning',  // Increases bomb range
  HEART: 'heart',         // Restores health
  BOOT: 'boot',          // Increases speed
  BOMB: 'bomb'           // Increases max bombs
};

// Sprite paths (relative to assets/images/sprites/upscaled/)
export const SPRITES = {
  PLAYER: {
    BLUE: {
      IDLE: 'player-blue-idle.png',
      WALK1: 'player-blue-walk-1.png',
      WALK2: 'player-blue-walk-2.png'
    },
    RED: {
      IDLE: 'player-red-idle.png',
      WALK1: 'player-red-walk-1.png',
      WALK2: 'player-red-walk-2.png'
    }
  },
  TILES: {
    FLOOR: 'tile-floor.png',
    WALL: 'tile-wall-gray.png',
    BLOCK: 'tile-block-blue.png'
  },
  OBJECTS: {
    BOMB1: 'bomb-1.png',
    BOMB2: 'bomb-2.png',
    LIGHTNING: 'powerup-lightning.png'
  },
  EFFECTS: {
    EXPLOSION1: 'explosion-1.png',
    EXPLOSION2: 'explosion-2.png',
    EXPLOSION3: 'explosion-3.png',
    EXPLOSION4: 'explosion-4.png'
  }
};
