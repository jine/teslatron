/**
 * Renderer System
 * Handles all canvas rendering using extracted sprites
 */

import { TILE_SIZE, TILE, COLORS } from '../config.js';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    
    // Sprite cache
    this.sprites = new Map();
    
    // Load sprites
    this.loadSprites();
  }

  async loadSprites() {
    const spriteFiles = [
      // Players
      'player-blue-idle.png',
      'player-blue-walk-1.png',
      'player-blue-walk-2.png',
      'player-red-idle.png',
      'player-red-walk-1.png',
      'player-red-walk-2.png',
      // Tiles
      'tile-floor.png',
      'tile-wall-gray.png',
      'tile-block-blue.png',
      // Objects
      'bomb-1.png',
      'bomb-2.png',
      'powerup-lightning.png',
      // Effects
      'explosion-1.png',
      'explosion-2.png',
      'explosion-3.png',
      'explosion-4.png'
    ];

    const loadPromises = spriteFiles.map(filename => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const name = filename.replace('.png', '');
          this.sprites.set(name, img);
          resolve();
        };
        img.onerror = () => {
          console.warn(`Failed to load sprite: ${filename}`);
          resolve();
        };
        img.src = `/assets/images/sprites/upscaled/${filename}`;
      });
    });

    await Promise.all(loadPromises);
    console.log(`Loaded ${this.sprites.size} sprites`);
  }

  clear() {
    this.ctx.fillStyle = COLORS.FLOOR;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawTile(x, y, type) {
    const px = x * TILE_SIZE;
    const py = y * TILE_SIZE;

    switch (type) {
      case TILE.FLOOR:
        this.drawSprite('tile-floor', px, py);
        break;
      case TILE.WALL:
        this.drawSprite('tile-wall-gray', px, py);
        break;
      case TILE.BLOCK:
        this.drawSprite('tile-block-blue', px, py);
        break;
      default:
        // Fallback to color if sprite not loaded
        this.ctx.fillStyle = COLORS.FLOOR;
        this.ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
    }
  }

  drawSprite(name, x, y, alpha = 1) {
    const sprite = this.sprites.get(name);
    if (sprite) {
      this.ctx.save();
      this.ctx.globalAlpha = alpha;
      this.ctx.drawImage(sprite, x, y);
      this.ctx.restore();
    } else {
      // Fallback: draw colored rectangle
      this.ctx.fillStyle = '#ff00ff'; // Magenta for missing sprites
      this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
    }
  }

  drawPlayer(player) {
    const px = player.x * TILE_SIZE;
    const py = player.y * TILE_SIZE;

    // Invulnerability flash
    if (player.isInvulnerable()) {
      this.ctx.globalAlpha = 0.5;
    }

    // Get current sprite based on animation state
    const spriteName = player.getCurrentSprite();
    this.drawSprite(spriteName, px, py);

    this.ctx.globalAlpha = 1;
  }

  drawBomb(bomb) {
    const px = bomb.x * TILE_SIZE;
    const py = bomb.y * TILE_SIZE;
    const spriteName = bomb.getSpriteName();
    this.drawSprite(spriteName, px, py);
  }

  drawExplosion(explosion) {
    const spriteName = explosion.getSpriteName();
    const alpha = explosion.getAlpha();

    for (const tile of explosion.tiles) {
      const px = tile.x * TILE_SIZE;
      const py = tile.y * TILE_SIZE;
      this.drawSprite(spriteName, px, py, alpha);
    }
  }

  drawPowerUp(powerUp) {
    const px = powerUp.x * TILE_SIZE;
    const py = powerUp.y * TILE_SIZE + powerUp.getRenderY();
    const spriteName = powerUp.getSpriteName();
    this.drawSprite(spriteName, px, py);
  }

  drawGrid(grid) {
    for (let y = 0; y < grid.tiles.length; y++) {
      for (let x = 0; x < grid.tiles[y].length; x++) {
        this.drawTile(x, y, grid.tiles[y][x]);
      }
    }
  }
}
