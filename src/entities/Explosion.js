/**
 * Explosion Entity
 * Area damage effect that destroys blocks and damages players
 */

import { TIMING, TILE } from '../config.js';

export class Explosion {
  constructor(x, y, range, grid, game) {
    this.x = x;
    this.y = y;
    this.range = range;
    this.grid = grid;
    this.game = game;
    this.lifetime = TIMING.EXPLOSION_DURATION;
    this.tiles = this.calculateExplosionTiles();
    this.animationFrame = 0;
  }

  calculateExplosionTiles() {
    const tiles = [{ x: this.x, y: this.y }];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    for (const [dx, dy] of directions) {
      for (let i = 1; i <= this.range; i++) {
        const nx = this.x + dx * i;
        const ny = this.y + dy * i;

        // Check bounds
        if (nx < 0 || nx >= this.grid.tiles[0].length || ny < 0 || ny >= this.grid.tiles.length) {
          break;
        }

        const tile = this.grid.getTile(nx, ny);

        // Stop at walls
        if (tile === TILE.WALL) break;

        tiles.push({ x: nx, y: ny });

        // Destroy blocks and stop
        if (tile === TILE.BLOCK) {
          this.grid.destroyBlock(nx, ny);
          // Chance to spawn power-up
          if (Math.random() < 0.3) {
            this.game.spawnPowerUp(nx, ny, 'lightning');
          }
          break;
        }

        // Trigger chain reaction on bombs
        if (tile === TILE.BOMB) {
          const bomb = this.game.getBombAt(nx, ny);
          if (bomb) {
            bomb.chainExplode();
          }
          break;
        }
      }
    }

    return tiles;
  }

  update() {
    this.lifetime--;
    this.animationFrame++;

    // Damage players in explosion
    for (const tile of this.tiles) {
      this.game.checkPlayerDamage(tile.x, tile.y);
    }

    return this.lifetime > 0;
  }

  getSpriteName() {
    // Cycle through explosion animation frames
    const frame = Math.floor(this.animationFrame / 4) % 4;
    return `explosion-${frame + 1}`;
  }

  getAlpha() {
    return this.lifetime / TIMING.EXPLOSION_DURATION;
  }
}
