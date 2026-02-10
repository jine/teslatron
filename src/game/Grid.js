/**
 * Grid System
 * Manages the tile grid, collision detection, and tile state
 */

import { GRID_W, GRID_H, TILE } from '../config.js';

export class Grid {
  constructor() {
    this.tiles = this.createGrid();
  }

  createGrid() {
    const grid = [];
    for (let y = 0; y < GRID_H; y++) {
      grid[y] = [];
      for (let x = 0; x < GRID_W; x++) {
        // Border walls
        if (x === 0 || x === GRID_W - 1 || y === 0 || y === GRID_H - 1) {
          grid[y][x] = TILE.WALL;
        }
        // Interior gray walls - checkerboard pattern (OBSERVED in footage)
        else if (x % 2 === 0 && y % 2 === 0) {
          grid[y][x] = TILE.WALL;
        }
        // Random blue blocks (~40% coverage)
        else if (Math.random() < 0.4 && !(x < 3 && y < 3)) {
          grid[y][x] = TILE.BLOCK;
        }
        // Floor
        else {
          grid[y][x] = TILE.FLOOR;
        }
      }
    }
    return grid;
  }

  getTile(x, y) {
    if (x < 0 || x >= GRID_W || y < 0 || y >= GRID_H) {
      return TILE.WALL; // Out of bounds = wall
    }
    return this.tiles[y][x];
  }

  setTile(x, y, type) {
    if (x >= 0 && x < GRID_W && y >= 0 && y < GRID_H) {
      this.tiles[y][x] = type;
    }
  }

  isWalkable(x, y) {
    const tile = this.getTile(x, y);
    return tile === TILE.FLOOR || tile === TILE.EXPLOSION;
  }

  isDestructible(x, y) {
    return this.getTile(x, y) === TILE.BLOCK;
  }

  destroyBlock(x, y) {
    if (this.isDestructible(x, y)) {
      this.setTile(x, y, TILE.FLOOR);
      return true;
    }
    return false;
  }

  placeBomb(x, y) {
    if (this.isWalkable(x, y)) {
      this.setTile(x, y, TILE.BOMB);
      return true;
    }
    return false;
  }

  removeBomb(x, y) {
    if (this.getTile(x, y) === TILE.BOMB) {
      this.setTile(x, y, TILE.FLOOR);
    }
  }

  clearExplosion(x, y) {
    if (this.getTile(x, y) === TILE.EXPLOSION) {
      this.setTile(x, y, TILE.FLOOR);
    }
  }

  // Get all floor tiles (for power-up spawning, etc.)
  getFloorTiles() {
    const floors = [];
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        if (this.tiles[y][x] === TILE.FLOOR) {
          floors.push({ x, y });
        }
      }
    }
    return floors;
  }

  // Reset grid for new game
  reset() {
    this.tiles = this.createGrid();
  }
}
