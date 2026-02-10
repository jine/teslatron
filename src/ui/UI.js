/**
 * UI System
 * Handles game UI, HUD, and game over screen
 */

export class UI {
  constructor() {
    this.heartsContainer = document.getElementById('hearts');
    this.timerDisplay = document.getElementById('timer');
    this.gameOverScreen = document.getElementById('game-over');
    this.winnerText = document.getElementById('winner-text');
    
    // Sidebar elements
    this.p1Health = document.getElementById('p1-health');
    this.p2Health = document.getElementById('p2-health');
    this.p1Bomb = document.getElementById('p1-bomb');
    this.p2Bomb = document.getElementById('p2-bomb');
  }

  updateHearts(health) {
    if (!this.heartsContainer) return;
    
    this.heartsContainer.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart' + (i >= health ? ' empty' : '');
      this.heartsContainer.appendChild(heart);
    }
  }

  updateTimer(seconds) {
    if (!this.timerDisplay) return;
    
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    this.timerDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  updateSidebar(player, cpu) {
    // Update health bars
    if (this.p1Health) {
      this.p1Health.style.width = (player.health / 3 * 100) + '%';
    }
    if (this.p2Health) {
      this.p2Health.style.width = (cpu.health / 3 * 100) + '%';
    }
    
    // Update bomb power bars
    if (this.p1Bomb) {
      this.p1Bomb.style.width = (player.bombRange / 6 * 100) + '%';
    }
    if (this.p2Bomb) {
      this.p2Bomb.style.width = (cpu.bombRange / 6 * 100) + '%';
    }
  }

  showGameOver(winner) {
    if (!this.gameOverScreen || !this.winnerText) return;
    
    this.winnerText.textContent = winner;
    this.gameOverScreen.style.display = 'block';
  }

  hideGameOver() {
    if (this.gameOverScreen) {
      this.gameOverScreen.style.display = 'none';
    }
  }
}
