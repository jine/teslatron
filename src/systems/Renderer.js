/**
 * Renderer System
 * Handles all canvas rendering using procedural drawing (no sprites)
 * This ensures accurate visuals matching the original Java Applet
 */

import { TILE_SIZE, TILE, COLORS } from '../config.js';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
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
        this.drawFloor(px, py);
        break;
      case TILE.WALL:
        this.drawWall(px, py);
        break;
      case TILE.BLOCK:
        this.drawBlock(px, py);
        break;
    }
  }

  drawFloor(px, py) {
    // Tan/beige floor
    this.ctx.fillStyle = COLORS.FLOOR;
    this.ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
    
    // Subtle texture dot
    this.ctx.fillStyle = '#b49564';
    this.ctx.fillRect(px + 4, py + 4, 3, 3);
  }

  drawWall(px, py) {
    // Gray wall with 3D effect and rivets
    const size = TILE_SIZE;
    
    // Base
    this.ctx.fillStyle = COLORS.WALL;
    this.ctx.fillRect(px, py, size, size);
    
    // Highlight (top/left)
    this.ctx.fillStyle = COLORS.WALL_LIGHT;
    this.ctx.fillRect(px, py, size, 4);
    this.ctx.fillRect(px, py, 4, size);
    
    // Shadow (bottom/right)
    this.ctx.fillStyle = COLORS.WALL_DARK;
    this.ctx.fillRect(px + size - 4, py, 4, size);
    this.ctx.fillRect(px, py + size - 4, size, 4);
    
    // Rivets (4 corners)
    this.ctx.fillStyle = '#404040';
    const rivetSize = Math.max(2, TILE_SIZE / 14);
    const offset = TILE_SIZE / 5;
    
    // Top-left
    this.ctx.fillRect(px + offset, py + offset, rivetSize, rivetSize);
    // Top-right
    this.ctx.fillRect(px + size - offset - rivetSize, py + offset, rivetSize, rivetSize);
    // Bottom-left
    this.ctx.fillRect(px + offset, py + size - offset - rivetSize, rivetSize, rivetSize);
    // Bottom-right
    this.ctx.fillRect(px + size - offset - rivetSize, py + size - offset - rivetSize, rivetSize, rivetSize);
  }

  drawBlock(px, py) {
    // Blue destructible block
    const size = TILE_SIZE;
    
    // Base
    this.ctx.fillStyle = COLORS.BLOCK;
    this.ctx.fillRect(px, py, size, size);
    
    // Highlight
    this.ctx.fillStyle = COLORS.BLOCK_LIGHT;
    this.ctx.fillRect(px, py, size, 4);
    this.ctx.fillRect(px, py, 4, size);
    
    // Shadow
    this.ctx.fillStyle = COLORS.BLOCK_DARK;
    this.ctx.fillRect(px + size - 4, py, 4, size);
    this.ctx.fillRect(px, py + size - 4, size, 4);
    
    // Small rivets
    this.ctx.fillStyle = '#004488';
    const rivetSize = Math.max(1, TILE_SIZE / 20);
    const offset = TILE_SIZE / 5;
    
    this.ctx.fillRect(px + offset, py + offset, rivetSize, rivetSize);
    this.ctx.fillRect(px + size - offset - rivetSize, py + offset, rivetSize, rivetSize);
    this.ctx.fillRect(px + offset, py + size - offset - rivetSize, rivetSize, rivetSize);
    this.ctx.fillRect(px + size - offset - rivetSize, py + size - offset - rivetSize, rivetSize, rivetSize);
  }

  drawPlayer(player) {
    const px = player.x * TILE_SIZE;
    const py = player.y * TILE_SIZE;
    const size = TILE_SIZE;

    // Invulnerability flash
    if (player.isInvulnerable()) {
      this.ctx.globalAlpha = 0.5;
    }

    // Calculate bobbing animation
    const bob = player.isMoving ? Math.sin(player.animationFrame * 2) * 3 : 0;
    
    // Shadow
    this.ctx.fillStyle = 'rgba(0,0,0,0.3)';
    this.ctx.fillRect(px + size * 0.2, py + size * 0.8, size * 0.6, size * 0.15);

    // Legs
    this.ctx.fillStyle = '#333';
    const legWidth = size * 0.2;
    const legHeight = size * 0.3;
    const legOffset = player.isMoving ? Math.sin(player.animationFrame * 3) * 3 : 0;
    
    // Left leg
    this.ctx.fillRect(px + size * 0.25, py + size * 0.6 + legOffset, legWidth, legHeight);
    // Right leg
    this.ctx.fillRect(px + size * 0.55, py + size * 0.6 - legOffset, legWidth, legHeight);

    // Body armor
    this.ctx.fillStyle = player.color === 'blue' ? COLORS.PLAYER_BLUE : COLORS.PLAYER_RED;
    this.ctx.fillRect(px + size * 0.15, py + size * 0.25 + bob, size * 0.7, size * 0.45);

    // Armor details
    this.ctx.fillStyle = '#fff';
    this.ctx.fillRect(px + size * 0.25, py + size * 0.3 + bob, size * 0.5, size * 0.1);
    
    this.ctx.fillStyle = '#666';
    this.ctx.fillRect(px + size * 0.2, py + size * 0.5 + bob, size * 0.6, size * 0.08);

    // Head/helmet
    this.ctx.fillStyle = player.color === 'blue' ? COLORS.PLAYER_BLUE : COLORS.PLAYER_RED;
    this.ctx.fillRect(px + size * 0.2, py + size * 0.05 + bob, size * 0.6, size * 0.25);

    // Face shield/visor
    this.ctx.fillStyle = '#88ccff';
    this.ctx.fillRect(px + size * 0.3, py + size * 0.15 + bob, size * 0.4, size * 0.12);
    
    this.ctx.fillStyle = '#4488aa';
    this.ctx.fillRect(px + size * 0.35, py + size * 0.18 + bob, size * 0.3, size * 0.04);

    // Helmet top
    this.ctx.fillStyle = '#fff';
    this.ctx.fillRect(px + size * 0.2, py + size * 0.05 + bob, size * 0.6, size * 0.05);

    // Direction indicator (white accent)
    if (player.direction === 'left') {
      this.ctx.fillStyle = '#fff';
      this.ctx.fillRect(px + size * 0.05, py + size * 0.15 + bob, size * 0.1, size * 0.1);
    } else if (player.direction === 'right') {
      this.ctx.fillStyle = '#fff';
      this.ctx.fillRect(px + size * 0.85, py + size * 0.15 + bob, size * 0.1, size * 0.1);
    }

    this.ctx.globalAlpha = 1;
  }

  drawBomb(bomb) {
    const px = bomb.x * TILE_SIZE;
    const py = bomb.y * TILE_SIZE;
    const size = TILE_SIZE;

    // Shadow
    this.ctx.fillStyle = 'rgba(0,0,0,0.3)';
    this.ctx.fillRect(px + size * 0.2, py + size * 0.85, size * 0.6, size * 0.1);

    // Bomb body (black)
    this.ctx.fillStyle = '#1a1a1a';
    const padding = size * 0.15;
    this.ctx.fillRect(px + padding, py + padding, size - padding * 2, size - padding * 2);

    // Yellow warning stripes
    this.ctx.strokeStyle = '#ffff00';
    this.ctx.lineWidth = Math.max(2, size / 16);
    this.ctx.beginPath();
    this.ctx.moveTo(px + size * 0.2, py + size * 0.3);
    this.ctx.lineTo(px + size * 0.3, py + size * 0.3);
    this.ctx.moveTo(px + size * 0.2, py + size * 0.7);
    this.ctx.lineTo(px + size * 0.3, py + size * 0.7);
    this.ctx.stroke();

    // Red blinking light
    if (bomb.shouldShowLight()) {
      // Light
      this.ctx.fillStyle = '#ff0000';
      this.ctx.beginPath();
      this.ctx.arc(px + size * 0.5, py + size * 0.35, size * 0.12, 0, Math.PI * 2);
      this.ctx.fill();

      // Glow
      this.ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
      this.ctx.beginPath();
      this.ctx.arc(px + size * 0.5, py + size * 0.35, size * 0.2, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  drawExplosion(explosion) {
    const alpha = explosion.getAlpha();
    const time = Date.now() / 50;

    this.ctx.save();
    this.ctx.globalAlpha = alpha;

    for (const tile of explosion.tiles) {
      const px = tile.x * TILE_SIZE;
      const py = tile.y * TILE_SIZE;
      const size = TILE_SIZE;

      // Cyan zigzag pattern
      this.ctx.strokeStyle = '#00ffff';
      this.ctx.lineWidth = Math.max(3, size / 10);

      // Draw zigzag
      this.ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const offset = Math.sin(time + i) * size * 0.08;
        const x = px + size * 0.2 + (i % 2 === 0 ? offset : -offset);
        const y = py + size * 0.2 + i * size * 0.15;
        if (i === 0) {
          this.ctx.moveTo(x, y);
        } else {
          this.ctx.lineTo(x, y);
        }
      }
      this.ctx.stroke();

      // Second zigzag
      this.ctx.strokeStyle = '#0088ff';
      this.ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const offset = Math.cos(time + i) * size * 0.08;
        const x = px + size * 0.8 - (i % 2 === 0 ? offset : -offset);
        const y = py + size * 0.2 + i * size * 0.15;
        if (i === 0) {
          this.ctx.moveTo(x, y);
        } else {
          this.ctx.lineTo(x, y);
        }
      }
      this.ctx.stroke();

      // Center glow
      this.ctx.fillStyle = `rgba(0, 255, 255, ${alpha * 0.5})`;
      this.ctx.fillRect(px + size * 0.1, py + size * 0.1, size * 0.8, size * 0.8);
    }

    this.ctx.restore();
  }

  drawPowerUp(powerUp) {
    const px = powerUp.x * TILE_SIZE;
    const py = powerUp.y * TILE_SIZE + powerUp.getRenderY();
    const size = TILE_SIZE;

    // Lightning bolt (yellow)
    this.ctx.fillStyle = '#ffff00';
    this.ctx.beginPath();
    this.ctx.moveTo(px + size * 0.65, py + size * 0.2);
    this.ctx.lineTo(px + size * 0.45, py + size * 0.45);
    this.ctx.lineTo(px + size * 0.6, py + size * 0.45);
    this.ctx.lineTo(px + size * 0.4, py + size * 0.8);
    this.ctx.lineTo(px + size * 0.65, py + size * 0.5);
    this.ctx.lineTo(px + size * 0.5, py + size * 0.5);
    this.ctx.closePath();
    this.ctx.fill();

    // Glow
    this.ctx.fillStyle = 'rgba(255, 255, 0, 0.3)';
    this.ctx.beginPath();
    this.ctx.arc(px + size * 0.5, py + size * 0.5, size * 0.4, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawGrid(grid) {
    for (let y = 0; y < grid.tiles.length; y++) {
      for (let x = 0; x < grid.tiles[y].length; x++) {
        this.drawTile(x, y, grid.tiles[y][x]);
      }
    }
  }
}
