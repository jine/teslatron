/**
 * Main Game Controller
 * Manages game state, entities, and game loop
 */

import { 
  GRID_W, GRID_H, TILE_SIZE, GAME_WIDTH, GAME_HEIGHT,
  TIMING, PLAYER 
} from '../config.js';
import { Grid } from './Grid.js';
import { Player } from '../entities/Player.js';
import { Bomb } from '../entities/Bomb.js';
import { Explosion } from '../entities/Explosion.js';
import { PowerUp } from '../entities/PowerUp.js';
import { input } from '../systems/Input.js';
import { Renderer } from '../systems/Renderer.js';
import { UI } from '../ui/UI.js';

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    
    // Set canvas size
    this.canvas.width = GAME_WIDTH;
    this.canvas.height = GAME_HEIGHT;
    
    // Game state
    this.running = true;
    this.timeRemaining = 20 * 60; // 20 minutes
    this.lastTime = 0;
    
    // Systems
    this.grid = new Grid();
    this.renderer = new Renderer(canvas);
    this.ui = new UI();
    
    // Entities
    this.player = new Player(1, 1, 'blue', false);
    this.cpu = new Player(GRID_W - 2, GRID_H - 2, 'red', true);
    this.bombs = [];
    this.explosions = [];
    this.powerUps = [];
    
    // Bind methods
    this.gameLoop = this.gameLoop.bind(this);
  }

  async init() {
    // Wait for sprites to load
    await this.renderer.loadSprites();
    
    // Start game loop
    requestAnimationFrame(this.gameLoop);
  }

  gameLoop(timestamp) {
    if (!this.lastTime) this.lastTime = timestamp;
    const deltaTime = timestamp - this.lastTime;

    if (this.running && deltaTime >= 16) {
      this.update(deltaTime);
      this.lastTime = timestamp;
    }

    this.render();
    requestAnimationFrame(this.gameLoop);
  }

  update(deltaTime) {
    // Update timer every second
    if (Math.floor(Date.now() / 1000) > Math.floor(this.lastTime / 1000)) {
      this.timeRemaining--;
      this.ui.updateTimer(this.timeRemaining);
      
      if (this.timeRemaining <= 0) {
        this.checkTimeWin();
      }
    }

    // Update entities
    this.player.update(this.grid, input, this);
    this.cpu.update(this.grid, input, this);

    // Update bombs
    this.bombs = this.bombs.filter(bomb => bomb.update());

    // Update explosions
    this.explosions = this.explosions.filter(explosion => explosion.update());

    // Update power-ups
    this.powerUps.forEach(pu => pu.update());

    // Check power-up collection
    this.checkPowerUpCollection();

    // Update UI
    this.ui.updateHearts(this.player.health);
    this.ui.updateSidebar(this.player, this.cpu);

    // Check win conditions
    this.checkWinConditions();
  }

  render() {
    this.renderer.clear();
    
    // Draw grid (tiles)
    this.renderer.drawGrid(this.grid);
    
    // Draw power-ups
    this.powerUps.forEach(pu => this.renderer.drawPowerUp(pu));
    
    // Draw bombs
    this.bombs.forEach(bomb => this.renderer.drawBomb(bomb));
    
    // Draw explosions
    this.explosions.forEach(ex => this.renderer.drawExplosion(ex));
    
    // Draw players
    this.renderer.drawPlayer(this.cpu);
    this.renderer.drawPlayer(this.player);
  }

  // Entity spawning
  spawnBomb(x, y, owner) {
    const bomb = new Bomb(x, y, owner, this);
    this.bombs.push(bomb);
  }

  spawnExplosion(x, y, range) {
    const explosion = new Explosion(x, y, range, this.grid, this);
    this.explosions.push(explosion);
  }

  spawnPowerUp(x, y, type) {
    const powerUp = new PowerUp(x, y, type);
    this.powerUps.push(powerUp);
  }

  // Helpers
  getBombAt(x, y) {
    return this.bombs.find(b => b.x === x && b.y === y);
  }

  checkPlayerDamage(x, y) {
    if (Math.floor(this.player.x) === x && Math.floor(this.player.y) === y) {
      this.player.takeDamage();
    }
    if (Math.floor(this.cpu.x) === x && Math.floor(this.cpu.y) === y) {
      this.cpu.takeDamage();
    }
  }

  checkPowerUpCollection() {
    for (let i = this.powerUps.length - 1; i >= 0; i--) {
      const pu = this.powerUps[i];
      
      // Check player
      if (Math.floor(this.player.x) === pu.x && Math.floor(this.player.y) === pu.y) {
        this.player.collectPowerUp(pu);
        this.powerUps.splice(i, 1);
        continue;
      }
      
      // Check CPU
      if (Math.floor(this.cpu.x) === pu.x && Math.floor(this.cpu.y) === pu.y) {
        this.cpu.collectPowerUp(pu);
        this.powerUps.splice(i, 1);
      }
    }
  }

  checkWinConditions() {
    if (this.player.dead && this.player.health <= 0) {
      this.endGame('CPU WINS!');
    } else if (this.cpu.dead && this.cpu.health <= 0) {
      this.endGame('PLAYER WINS!');
    }
  }

  checkTimeWin() {
    if (this.player.health > this.cpu.health) {
      this.endGame('PLAYER WINS!');
    } else if (this.cpu.health > this.player.health) {
      this.endGame('CPU WINS!');
    } else {
      this.endGame('DRAW!');
    }
  }

  endGame(winner) {
    this.running = false;
    this.ui.showGameOver(winner);
  }

  restart() {
    // Reset game state
    this.running = true;
    this.timeRemaining = 20 * 60;
    
    // Reset grid
    this.grid.reset();
    
    // Reset entities
    this.player = new Player(1, 1, 'blue', false);
    this.cpu = new Player(GRID_W - 2, GRID_H - 2, 'red', true);
    this.bombs = [];
    this.explosions = [];
    this.powerUps = [];
    
    // Hide game over screen
    this.ui.hideGameOver();
  }
}
