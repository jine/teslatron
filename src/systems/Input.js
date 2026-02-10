/**
 * Input System
 * Handles keyboard input for player controls
 */

import { KEYS } from '../config.js';

export class Input {
  constructor() {
    this.keys = {};
    this.setupListeners();
  }

  setupListeners() {
    document.addEventListener('keydown', (e) => {
      this.keys[e.key] = true;
    });

    document.addEventListener('keyup', (e) => {
      this.keys[e.key] = false;
    });
  }

  isPressed(keyGroup) {
    if (typeof keyGroup === 'string') {
      return !!this.keys[keyGroup];
    }
    if (Array.isArray(keyGroup)) {
      return keyGroup.some(key => this.keys[key]);
    }
    return false;
  }

  isUp() {
    return this.isPressed(KEYS.UP);
  }

  isDown() {
    return this.isPressed(KEYS.DOWN);
  }

  isLeft() {
    return this.isPressed(KEYS.LEFT);
  }

  isRight() {
    return this.isPressed(KEYS.RIGHT);
  }

  isBomb() {
    return this.isPressed(KEYS.BOMB);
  }

  isChat() {
    return this.isPressed(KEYS.CHAT);
  }

  // Get movement direction as {x, y}
  getMovement() {
    let dx = 0;
    let dy = 0;

    if (this.isUp()) dy = -1;
    else if (this.isDown()) dy = 1;
    else if (this.isLeft()) dx = -1;
    else if (this.isRight()) dx = 1;

    return { x: dx, y: dy };
  }

  // Prevent default for game keys
  preventDefaults(e) {
    if (this.isBomb()) {
      e.preventDefault();
    }
  }
}

// Singleton instance
export const input = new Input();
