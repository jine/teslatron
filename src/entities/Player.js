/**
 * Player Entity
 * Represents a player character in the game
 */

import { PLAYER, TILE, TIMING } from '../config.js';

export class Player {
  constructor(x, y, color, isCpu = false) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.isCpu = isCpu;
    
    // Stats
    this.health = PLAYER.MAX_HEALTH;
    this.maxHealth = PLAYER.MAX_HEALTH;
    this.bombRange = PLAYER.BASE_RANGE;
    this.maxBombs = PLAYER.MAX_BOMBS;
    this.activeBombs = 0;
    this.speed = PLAYER.BASE_SPEED;
    
    // State
    this.moveTimer = 0;
    this.invulnerable = 0;
    this.direction = 'down';
    this.animationFrame = 0;
    this.dead = false;
    this.respawnTimer = 0;
    this.isMoving = false;
  }

  update(grid, input, game) {
    if (this.dead) {
      this.respawnTimer--;
      if (this.respawnTimer <= 0) {
        this.respawn();
      }
      return;
    }

    if (this.invulnerable > 0) {
      this.invulnerable--;
    }

    this.animationFrame += 0.15;

    if (this.isCpu) {
      this.updateAI(grid, game);
    } else {
      this.updateInput(grid, input);
    }
  }

  updateInput(grid, input) {
    if (this.moveTimer > 0) {
      this.moveTimer--;
      this.isMoving = false;
      return;
    }

    const movement = input.getMovement();
    
    if (movement.x !== 0 || movement.y !== 0) {
      const newX = this.x + movement.x;
      const newY = this.y + movement.y;

      if (grid.isWalkable(newX, newY)) {
        this.x = Math.round(newX);
        this.y = Math.round(newY);
        this.moveTimer = Math.floor(1 / this.speed);
        this.isMoving = true;
        
        // Update direction
        if (movement.x > 0) this.direction = 'right';
        else if (movement.x < 0) this.direction = 'left';
        else if (movement.y > 0) this.direction = 'down';
        else if (movement.y < 0) this.direction = 'up';
      }
    } else {
      this.isMoving = false;
    }
  }

  updateAI(grid, game) {
    if (this.moveTimer > 0) {
      this.moveTimer--;
      return;
    }

    // Simple AI: move towards player, avoid bombs
    const player = game.player;
    let dx = 0;
    let dy = 0;

    // Move towards player with some randomness
    if (Math.random() < 0.7) {
      if (player.x > this.x) dx = 1;
      else if (player.x < this.x) dx = -1;
      else if (player.y > this.y) dy = 1;
      else if (player.y < this.y) dy = -1;
    } else {
      // Random movement
      const dirs = [[0,1], [0,-1], [1,0], [-1,0]];
      const dir = dirs[Math.floor(Math.random() * dirs.length)];
      dx = dir[0];
      dy = dir[1];
    }

    const newX = this.x + dx;
    const newY = this.y + dy;

    if (grid.isWalkable(newX, newY)) {
      this.x = Math.round(newX);
      this.y = Math.round(newY);
      this.moveTimer = Math.floor(1 / this.speed);
      this.isMoving = true;
    }

    // AI bomb placement
    if (Math.random() < 0.05 && this.activeBombs < this.maxBombs) {
      this.placeBomb(grid, game);
    }
  }

  placeBomb(grid, game) {
    if (this.dead || this.activeBombs >= this.maxBombs) return false;
    
    const bx = Math.floor(this.x);
    const by = Math.floor(this.y);
    
    if (grid.placeBomb(bx, by)) {
      game.spawnBomb(bx, by, this);
      this.activeBombs++;
      return true;
    }
    return false;
  }

  takeDamage() {
    if (this.dead || this.invulnerable > 0) return;

    this.health--;
    this.invulnerable = TIMING.INVULNERABILITY;

    if (this.health <= 0) {
      this.die();
    }
  }

  die() {
    this.dead = true;
    this.respawnTimer = TIMING.RESPAWN;
  }

  respawn() {
    this.dead = false;
    this.health = this.maxHealth;
    this.x = this.isCpu ? 11 : 1;
    this.y = this.isCpu ? 9 : 1;
    this.invulnerable = TIMING.RESPAWN;
    this.activeBombs = 0;
  }

  collectPowerUp(powerUp) {
    switch (powerUp.type) {
      case 'lightning':
        this.bombRange = Math.min(this.bombRange + 1, PLAYER.MAX_RANGE);
        break;
      case 'heart':
        this.health = Math.min(this.health + 1, this.maxHealth);
        break;
      case 'boot':
        this.speed = Math.min(this.speed + 0.02, 0.2);
        break;
      case 'bomb':
        this.maxBombs++;
        break;
    }
  }

  getCurrentSprite() {
    // Return sprite name based on state
    const prefix = this.color === 'blue' ? 'player-blue' : 'player-red';
    
    if (this.isMoving) {
      const frame = Math.floor(this.animationFrame) % 2;
      return frame === 0 ? `${prefix}-walk-1` : `${prefix}-walk-2`;
    }
    return `${prefix}-idle`;
  }

  isInvulnerable() {
    return this.invulnerable > 0 && Math.floor(Date.now() / 100) % 2 === 0;
  }
}
