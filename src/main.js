/**
 * Main Entry Point
 * Initializes the game and sets up event listeners
 */

import { Game } from './game/Game.js';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  
  if (!canvas) {
    console.error('Game canvas not found!');
    return;
  }

  // Create and initialize game
  const game = new Game(canvas);
  game.init().then(() => {
    console.log('Teslatron initialized successfully!');
    console.log('Loaded with upscaled 64x64 sprites');
  });

  // Expose game instance for debugging
  window.game = game;

  // Prevent spacebar from scrolling
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
    }
  });
});

// Log game info
console.log('╔════════════════════════════════════╗');
console.log('║         TESLATRON v1.0.0           ║');
console.log('║   Reverse Engineered Remake        ║');
console.log('╚════════════════════════════════════╝');
console.log('Controls: WASD/Arrows to move, SPACE to place bomb');
