/**
 * Bomb Entity
 * Timed explosive that creates explosions
 */

import { TIMING, TILE } from '../config.js';

export class Bomb {
  constructor(x, y, owner, game) {
    this.x = x;
    this.y = y;
    this.owner = owner;
    this.game = game;
    this.timer = TIMING.BOMB_FUSE;
    this.range = owner.bombRange;
    this.exploded = false;
  }

  update() {
    if (this.exploded) return false;

    this.timer--;
    
    if (this.timer <= 0) {
      this.explode();
      return false;
    }
    return true;
  }

  explode() {
    if (this.exploded) return;
    this.exploded = true;
    
    // Remove from grid
    this.game.grid.removeBomb(this.x, this.y);
    
    // Create explosion
    this.game.spawnExplosion(this.x, this.y, this.range);
    
    // Return bomb to owner
    if (this.owner.activeBombs > 0) {
      this.owner.activeBombs--;
    }
  }

  // Triggered by another explosion (chain reaction)
  chainExplode() {
    this.explode();
  }

  getBlinkRate() {
    // Blink faster as timer runs down
    return Math.max(5, Math.floor(this.timer / 20));
  }

  shouldShowLight() {
    const blinkRate = this.getBlinkRate();
    return Math.floor(Date.now() / (100 + blinkRate * 10)) % 2 === 0;
  }

  getSpriteName() {
    // Alternate between bomb sprites for animation
    return this.shouldShowLight() ? 'bomb-1' : 'bomb-2';
  }
}
