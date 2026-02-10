/**
 * PowerUp Entity
 * Collectible items that enhance player abilities
 */

export class PowerUp {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.bobOffset = 0;
    this.collected = false;
  }

  update() {
    // Animate bobbing
    this.bobOffset = Math.sin(Date.now() / 200) * 3;
  }

  getSpriteName() {
    switch (this.type) {
      case 'lightning':
        return 'powerup-lightning';
      default:
        return 'powerup-lightning';
    }
  }

  getRenderY() {
    return this.bobOffset;
  }
}
