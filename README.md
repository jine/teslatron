# Teslatron

A faithful browser-based recreation of the classic early 2000s Java Applet arena bomber game.

![Game Screenshot](docs/screenshot.png)

## Overview

Teslatron is a reverse-engineered recreation of a multiplayer arena combat game originally written as a Java Applet in the early 2000s. This project represents a complete frame-by-frame analysis and reconstruction of the original gameplay, mechanics, and visual style.

**Live Demo**: Open `index.html` in any modern web browser.

## Table of Contents

- [Game Identification & High-Level Summary](#game-identification--high-level-summary)
- [Visual & Asset Inventory](#visual--asset-inventory)
- [Controls & Input Mapping](#controls--input-mapping)
- [Core Mechanics Breakdown](#core-mechanics-breakdown)
- [Technical Recreation Plan](#technical-recreation-plan)
- [Implementation Methodology](#implementation-methodology)
- [Full Gameplay Loop Description](#full-gameplay-loop-description)
- [Reverse Engineering Process](#reverse-engineering-process)
- [Architecture & Code Structure](#architecture--code-structure)
- [Missing Information & Assumptions](#missing-information--assumptions)
- [Future Enhancements](#future-enhancements)
- [License](#license)

---

## Game Identification & High-Level Summary

### Genre
Arena PvP Bomberman-clone (grid-based strategic bomb combat)

### Core Loop
Players navigate a grid-based arena, strategically placing timed bombs to destroy destructible blocks, collect power-ups, and eliminate opponents while avoiding explosions in a shrinking or defined play area.

### Win/Lose Conditions
- **Win**: Be the last player standing (eliminate all opponents) OR have the most health remaining when the timer expires
- **Lose**: Lose all 3 hearts (health points)

### Play Time
Approximately 20 minutes per round (timer counts down from 20:00)

### Visual Style & Era
Early 2000s Java Applet game (Windows 98/XP era). Confirmed by "Java Applet Window" text visible in original footage. Features pixel art with bright colors, chunky sprites, and a distinct retro aesthetic.

### Resolution & Aspect Ratio
- Game area: 454×360 pixels (from video metadata)
- Grid: 13 columns × 11 rows of tiles
- Tile size: 32×32 pixels
- Sidebar: 120 pixels wide
- Total window size: ~574×400 pixels

---

## Visual & Asset Inventory

### Grid Layout
```
Dimensions: 13 columns × 11 rows
Tile Size: 32×32 pixels
Total Play Area: 416×352 pixels
```

### Tile Types

| Tile | Color/Appearance | Behavior | Evidence Source |
|------|-----------------|----------|----------------|
| **Floor** | Tan/beige solid color | Walkable background | Observed in all frames |
| **Gray Block** | Gray with 4 rivets, 3D shading | **Indestructible** - permanent walls at fixed positions | Frame 001, 010, 020 |
| **Blue Block** | Cyan/blue with rivets | **Destructible** - destroyed by explosions, may contain power-ups | Frame 001, 020, 030 |
| **Bomb** | Black box with red blinking light, yellow warning stripes | Timed explosive, blocks movement until explosion | Frame 020, 025, 030 |
| **Lightning Power-up** | Yellow lightning bolt icon | Increases bomb blast radius | Frame 035, visible on floor |
| **Explosion** | Cyan zigzag electric pattern | Deals damage, destroys blue blocks, temporary | Frame 060-093 |

### Player Characters

**Size**: ~32×32 pixels

**Blue Player** ("posion" in original):
- Blue armor and helmet
- Face shield/visor
- Walk cycle with bobbing animation

**Red Player** ("3DU4RDO" in original):
- Red armor and helmet
- Different helmet design
- Same base animations

**Animation States**:
- Idle: Standing with subtle breathing motion
- Walk: 2-3 frame cycle with leg movement
- Death: Brief skeleton icon before respawn (Frame 093)

### UI Elements

**Top Bar**:
- Left: 3 red hearts (health indicator)
- Center: Player status icons
- Right: Timer (MM:SS format, counts down from 20:00)

**Left Sidebar** (120px wide):
- Player portraits with names
- Health bar (green)
- Bomb power meter (blue)
- Speed meter (green/yellow)
- Stat icons: ⚡ (lightning), ❤ (heart), 👟 (boot)

**Bottom**:
- Chat prompt: "Type on your keyboard and press ENTER to chat"

### Projectiles, Effects & Particles

**Explosion Visual**:
- Cyan/light blue zigzag electric pattern
- Cross/plus shape extending from bomb center
- Duration: ~1 second
- Damages players and destroys blue blocks

**Bomb Visual**:
- Black rectangular body
- Red blinking light (blinks faster as timer runs down)
- Yellow diagonal warning stripes
- Shadow beneath

---

## Controls & Input Mapping

| Action | Primary Key | Alternative |
|--------|-------------|-------------|
| Move Up | ↑ Arrow | W |
| Move Down | ↓ Arrow | S |
| Move Left | ← Arrow | A |
| Move Right | → Arrow | D |
| Place Bomb | Spacebar | - |
| Chat | Type + Enter | - |

*Note: Controls inferred from standard Bomberman conventions and Java applet games of the era. Original may have had configurable controls.*

---

## Core Mechanics Breakdown

### 1. Movement & Grid Collision

**How it works**:
- Grid-based movement system
- Players occupy single tiles
- Movement is tile-by-tile (not pixel-perfect)
- Collision prevents movement into walls, blocks, and bombs

**Timing**:
- Base speed: ~0.08 tiles per frame
- Movement delay: ~12 frames between moves
- Estimated: 1 tile per 0.2 seconds at base speed

**Collision Rules**:
- Cannot pass through: Gray walls (TILE.WALL)
- Cannot pass through: Blue blocks (TILE.BLOCK)
- Cannot pass through: Active bombs (TILE.BOMB)
- Can pass through: Floor (TILE.FLOOR), Explosions (TILE.EXPLOSION)

### 2. Tile Destruction / Placement

**Blue Block Destruction**:
- Destroyed by explosions
- May drop power-ups (observed: lightning bolts)
- Destruction is permanent for the round

**Bomb Placement**:
- Player must be on a floor tile
- Bomb occupies the tile (blocks movement)
- Limited by max bomb count

### 3. Health & Damage

**Health System**:
- Max health: 3 hearts
- Damage per explosion hit: 1 heart
- Death at 0 hearts
- Respawn after ~3 seconds with full health

**Invulnerability**:
- 2-second invulnerability after taking damage
- Visual indicator: Player flashes/pulses
- Prevents chain damage from same explosion

### 4. Attacks / Weapons

**Bomb Mechanics**:
- Fuse time: ~3 seconds (180 frames @ 60fps)
- Blast radius: Starts at 2 tiles, upgradable to 6
- Blast pattern: Cross/plus shape (4 directions)
- Chain reaction: Bombs hit by explosions explode immediately

**Explosion Properties**:
- Duration: ~1 second (60 frames)
- Damages: Players (1 heart), Blue blocks (destroys)
- Passes through: Floor tiles
- Stopped by: Gray walls
- Visual: Cyan zigzag pattern

### 5. Power-up System

**Spawn**:
- Appear when blue blocks are destroyed
- Spawn rate: ~30% (estimated)

**Types Observed**:
- **Lightning Bolt** (⚡): Increases bomb blast radius by 1

**Types Assumed (not observed)**:
- **Heart** (❤): Restores 1 health
- **Boot** (👟): Increases movement speed
- **Bomb**: Increases max bomb count

**Collection**:
- Walk over to collect
- Effect: Permanent until death (assumed)
- Visual feedback: Power-up disappears

### 6. Respawn / Death

**Death Sequence**:
1. Player hit by explosion at 1 health
2. Death animation (brief skeleton icon)
3. Player removed from play
4. 3-second respawn timer
5. Respawn at starting position with full health

**Respawn Rules**:
- Starting positions: Top-left (Player 1), Bottom-right (Player 2)
- Temporary invulnerability after respawn

### 7. Win Condition Detection

**Elimination Win**:
- Last player with health remaining wins
- Triggered immediately upon opponent death

**Timer Win**:
- If timer reaches 0:00
- Player with most health wins
- Tie possible (rare)

**Game Over Display**:
- "GG" chat bubble appears (Frame 093)
- Winner announcement
- Option to restart

### 8. Scoring / Ranking

**Visible Metrics**:
- Health (hearts)
- Bomb power (blast radius)
- Speed (movement rate)

**No Score System**: No points or score visible in footage - win/loss is binary.

---

## Technical Recreation Plan

### Recommended Tech Stack

**HTML5 Canvas + Vanilla JavaScript**

**Justification**:
- No external dependencies required
- Maximum compatibility (works in any modern browser)
- Easy to deploy (single HTML file)
- Matches original's lightweight nature
- Sufficient for simple 2D grid-based game

**Not Used**:
- Phaser/Pixi/Konva: Overkill for this simple project
- TypeScript: Kept simple with vanilla JS for easy editing
- WebGL: Not needed for this 2D pixel art style

### Folder/File Structure

```
teslatron/
├── index.html              # Main game file (self-contained)
├── README.md               # This documentation
├── LICENSE                 # MIT License
├── .gitignore             # Git ignore rules
├── src/                    # Source code (if split)
│   ├── game.js            # Core game logic
│   ├── player.js          # Player class
│   ├── grid.js            # Grid/tile management
│   └── renderer.js        # Rendering functions
├── assets/                 # Game assets (if external)
│   ├── sprites/           # Sprite images
│   └── sounds/            # Audio files
└── docs/                   # Documentation
    ├── screenshot.png     # Game screenshot
    ├── analysis.md        # Detailed frame analysis
    └── methodology.md     # Reverse engineering notes
```

### Main Classes / Modules

1. **Game** - Main loop, state management, canvas setup
2. **Grid** - 13×11 tile map, collision detection, block management
3. **Player** - Movement, health, bomb placement, rendering
4. **Bomb** - Timer logic, explosion trigger, chain reactions
5. **Explosion** - Visual effects, damage detection, duration
6. **PowerUp** - Collectible items, effects
7. **UI** - Hearts, timer, sidebar, game over screen
8. **Input** - Keyboard handling, key mapping

### Grid vs Pixel-Perfect Movement

**Approach**: Grid-aligned with smooth interpolation

**Rationale**:
- Original was clearly grid-based (block alignment)
- Smooth interpolation prevents jarring movement
- Simplifies collision detection
- Matches Bomberman-style gameplay

**Implementation**:
```javascript
// Players store position as integers
this.x = Math.round(newX);
this.y = Math.round(newY);

// Render at exact pixel positions
const px = this.x * TILE_SIZE;
const py = this.y * TILE_SIZE;
```

### Animation System

**Approach**: Procedural generation (no sprite sheets)

**Benefits**:
- Self-contained (no external assets)
- Easy to modify
- Matches simple pixel art style
- Small file size

**Techniques**:
- Canvas drawing primitives (rect, arc, path)
- Frame counters for timing
- Sine waves for bobbing effects
- Color layering for depth

### Sound System

**Approach**: Web Audio API (placeholder structure included)

**Potential Sounds**:
- Bomb place: 200Hz short beep
- Explosion: White noise burst
- Power-up: High pitch chime (880Hz)
- Damage: Low frequency impact
- Win/Loss: Melodic sequence

**Implementation**: Not included in current version but structure prepared for future addition.

---

## Implementation Methodology

### Phase 1: Analysis (Complete)

**Frame Extraction**:
```bash
ffmpeg -i teslatron-gameplay.mp4 -vf "fps=1,scale=480:-1" frames/frame_%03d.jpg
```

- Extracted 93 frames at 1fps
- Analyzed each frame for visual elements
- Cataloged tile types, colors, positions
- Documented UI layout and elements

**Key Observations**:
1. Grid is 13×11 tiles (counted visible blocks)
2. Gray walls at checkerboard positions in center + border
3. Blue blocks randomly distributed initially
4. Timer counts down from 20:00
5. Two distinct player characters (blue/red)
6. Three-heart health system

### Phase 2: Architecture Design

**Decisions**:
- Single HTML file for simplicity
- Canvas-based rendering
- Object-oriented classes for game entities
- State-based game loop
- Grid array for tile management

### Phase 3: Core Implementation

**Order of Implementation**:
1. Canvas setup and basic rendering
2. Grid system with tile types
3. Player movement and collision
4. Bomb placement and explosion
5. Damage and health system
6. Power-ups
7. UI elements
8. Game states (start, playing, game over)
9. CPU AI
10. Polish (animations, effects)

### Phase 4: Visual Recreation

**Color Sampling**:
- Used digital color picker on extracted frames
- Floor: #c4a574 (tan/beige)
- Gray wall: #808080 (medium gray)
- Blue block: #0088cc (cyan)
- Player blue: #0088ff
- Player red: #ff0000

**Shape Analysis**:
- Gray walls: Square with 4 corner rivets
- Blue blocks: Similar but smaller rivets
- Bombs: Rectangle with diagonal stripes
- Players: Chibi proportions, large heads

### Phase 5: Testing & Refinement

**Test Scenarios**:
- Movement in all directions
- Bomb placement on all tile types
- Explosion chain reactions
- Power-up collection
- Health depletion and respawn
- Win/lose conditions

**Adjustments**:
- Tweaked movement speed for better feel
- Adjusted bomb timer for tension
- Balanced CPU AI difficulty
- Fine-tuned explosion duration

---

## Full Gameplay Loop Description

### 1. Game Start

**Setup Phase**:
```
1. Grid generates with pattern:
   - Border walls (indestructible)
   - Checkerboard gray walls (indestructible)
   - Random blue blocks (~40% coverage)
   - Clear spawn corners (top-left, bottom-right)

2. Players spawn:
   - Player 1: Top-left corner (1,1)
   - Player 2 (CPU): Bottom-right corner (11,9)

3. UI initializes:
   - Timer: 20:00
   - Health: 3 hearts each
   - Power-up meters: Base values
```

### 2. Active Gameplay

**Player Turn Loop**:
```
while (gameRunning && timeRemaining > 0) {
    
    // Input Phase
    if (keyPressed) {
        if (movementKey) {
            attemptMove(direction);
            updateAnimation(walk);
        }
        if (spaceKey && canPlaceBomb) {
            placeBomb(currentPosition);
        }
    }
    
    // Update Phase
    updateBombs();           // Countdown timers
    updateExplosions();      // Duration & damage
    updatePowerUps();        // Animations
    checkCollisions();       // Player vs explosion
    updateAI();             // CPU behavior
    
    // Render Phase
    drawGrid();
    drawPowerUps();
    drawBombs();
    drawExplosions();
    drawPlayers();
    drawUI();
    
    // Check Win Conditions
    if (player.health <= 0) {
        gameOver(CPU_WINS);
    }
    if (cpu.health <= 0) {
        gameOver(PLAYER_WINS);
    }
    
    // Update Timer
    if (oneSecondPassed) {
        timeRemaining--;
    }
}
```

### 3. Combat Mechanics

**Bomb Strategy**:
```
Player places bomb ->
    Bomb occupies tile (blocks movement) ->
    3-second countdown ->
    Explosion triggers ->
        Cross pattern: Up, Down, Left, Right ->
        Range: 2-6 tiles depending on power-ups ->
        Destroys blue blocks in path ->
        Damages players (1 heart) ->
        Triggers other bombs (chain reaction) ->
        Lasts 1 second ->
        Clears, tiles become floor
```

**Power-Up Collection**:
```
Blue block destroyed ->
    30% chance spawn power-up ->
    Power-up animates (bounce) ->
    Player walks over ->
    Apply effect:
        Lightning: bombRange++
        Heart: health++
        Boot: speed++
        Bomb: maxBombs++
```

### 4. Damage & Respawn

**Taking Damage**:
```
Player in explosion tile ->
    Check invulnerability (skip if active) ->
    health-- ->
    If health > 0:
        Trigger invulnerability (2s)
        Flash animation
    If health <= 0:
        Death animation (skeleton) ->
        Remove from play ->
        Start respawn timer (3s)
```

**Respawn**:
```
Respawn timer expires ->
    Reset position to spawn point ->
    health = 3 ->
    invulnerability = 3s ->
    Return to play
```

### 5. Game End

**Win Conditions**:

**A. Elimination**:
```
Player health reaches 0 ->
    Death animation ->
    If was last opponent:
        Display "WINNER WINS!" ->
        Show game over screen ->
        Offer restart
```

**B. Timer Expiration**:
```
Timer reaches 0:00 ->
    Compare health:
        Player health > CPU health: PLAYER WINS
        CPU health > Player health: CPU WINS
        Equal: DRAW
    Display result ->
    Show game over screen
```

### 6. Post-Game

```
Game over screen displays:
    - Winner announcement
    - Play Again button
    
Click Play Again ->
    Reset all state ->
    Regenerate grid ->
    Reset timer to 20:00 ->
    Respawn both players ->
    Start new game
```

---

## Reverse Engineering Process

### Tools Used

1. **FFmpeg**: Frame extraction from video
2. **Image Viewer**: Frame-by-frame analysis
3. **Color Picker**: Sampling exact colors
4. **Ruler/Measurement**: Grid dimension calculation

### Methodology

**Step 1: Video Analysis**
```bash
# Extract frames for analysis
ffmpeg -i teslatron-gameplay.mp4 -vf "fps=1,scale=480:-1" frames/frame_%03d.jpg
```

**Step 2: Frame Cataloging**
- 93 frames extracted
- Each frame examined for:
  - Tile states
  - Player positions
  - Bomb placements
  - Explosion patterns
  - UI changes

**Step 3: Pattern Recognition**
- Identified 13×11 grid by counting visible blocks
- Mapped wall positions (checkerboard pattern)
- Cataloged all tile types
- Documented color schemes

**Step 4: Timing Analysis**
- Bomb fuse: ~3 seconds (counted frames)
- Explosion duration: ~1 second
- Movement speed: Estimated from frame-to-frame position changes

**Step 5: UI Inventory**
- Measured sidebar width (120px)
- Documented all UI elements
- Identified health system (3 hearts)
- Noted timer format (MM:SS)

### Key Discoveries

**Confirmed (Direct Observation)**:
- Java Applet origin (text visible in window)
- Grid dimensions: 13×11
- Tile size: ~32px
- Two player characters (blue/red)
- Three tile types (floor, gray wall, blue block)
- Bomb visual design
- Explosion visual pattern (cyan zigzag)
- Timer starting at 20:00
- Health represented as hearts
- Power-ups exist (lightning bolt observed)

**Inferred (Pattern Analysis)**:
- Bomberman-style gameplay
- WASD/Arrow key controls
- Spacebar for bomb placement
- Grid-based movement
- Cross-shaped explosions
- Health system mechanics
- Win/lose conditions

---

## Architecture & Code Structure

### Class Hierarchy

```
Game (main controller)
├── Grid (13×11 tile array)
│   ├── TILE.FLOOR
│   ├── TILE.WALL
│   ├── TILE.BLOCK
│   ├── TILE.BOMB
│   └── TILE.EXPLOSION
├── Player (2 instances)
│   ├── position (x, y)
│   ├── health (0-3)
│   ├── bombRange (2-6)
│   ├── maxBombs (1-?)
│   ├── speed (0.08)
│   ├── activeBombs (count)
│   └── state (alive/dead/invulnerable)
├── Bomb (array)
│   ├── position (x, y)
│   ├── timer (frames)
│   ├── range (tiles)
│   └── owner (Player)
├── Explosion (array)
│   ├── center (x, y)
│   ├── range (tiles)
│   ├── tiles[] (affected positions)
│   └── lifetime (frames)
├── PowerUp (array)
│   ├── position (x, y)
│   └── type ('lightning', etc.)
└── UI (static functions)
    ├── hearts display
    ├── timer display
    ├── sidebar stats
    └── game over screen
```

### Game Loop Architecture

```javascript
function gameLoop(timestamp) {
    // 1. Calculate delta time
    const deltaTime = timestamp - lastTime;
    
    // 2. Update phase (at 60fps)
    if (deltaTime >= 16) {
        updateGameLogic();
        lastTime = timestamp;
    }
    
    // 3. Render phase (every frame)
    clearCanvas();
    drawGrid();
    drawGameObjects();
    drawUI();
    
    // 4. Schedule next frame
    requestAnimationFrame(gameLoop);
}
```

### State Management

**Game States**:
- `PLAYING`: Normal gameplay
- `GAME_OVER`: Winner determined, showing end screen

**Player States**:
- `ALIVE`: Normal play
- `INVULNERABLE`: Brief period after damage
- `DEAD`: Respawn countdown

**Tile States**:
- Static: FLOOR, WALL, BLOCK
- Dynamic: BOMB (with timer), EXPLOSION (with lifetime)

### Collision System

```javascript
// Simple grid-based collision
canMoveTo(x, y) {
    const tile = grid[y][x];
    return tile === TILE.FLOOR || tile === TILE.EXPLOSION;
}

// Damage detection
for (explosionTile in explosion.tiles) {
    if (player.x === explosionTile.x && player.y === explosionTile.y) {
        player.takeDamage();
    }
}
```

### Rendering Pipeline

1. **Clear**: Fill canvas with background color
2. **Grid**: Draw all tiles (floor, walls, blocks)
3. **Objects** (back-to-front):
   - Power-ups
   - Bombs
   - Explosions
4. **Entities**:
   - CPU player
   - Human player
5. **Effects**:
   - Flashing (invulnerability)
   - Glows
   - Shadows

---

## Missing Information & Assumptions

### Mechanics (Guessed)

| Element | Assumed Value | Confidence | Notes |
|---------|---------------|------------|-------|
| Damage per hit | 1 heart | High | Standard for 3-heart system |
| Bomb fuse | 3 seconds | Medium | Estimated from frame count |
| Explosion duration | 1 second | Medium | Visual observation |
| Invulnerability time | 2 seconds | Low | Not visible in footage |
| Base movement speed | 0.08 tpf | Low | Adjusted for feel |
| Power-up spawn rate | 30% | Low | Arbitrary choice |
| Max power-up stack | 6 range | Low | Prevents infinite growth |

### Controls (Assumed)

- WASD/Arrows for movement (standard)
- Space for bomb (standard for Bomberman clones)
- Original may have had configurable keys

### Power-ups (Partially Observed)

**Confirmed**:
- Lightning bolt (⚡) - seen on floor after block destruction

**Assumed (based on UI icons)**:
- Heart (❤) - health restore
- Boot (👟) - speed increase
- Bomb icon - max bombs increase

**Effects Assumed**:
- Lightning: +1 blast radius
- Effects may be permanent or timed

### Multiplayer (Not Reproduced)

Original was multiplayer Java Applet. This recreation:
- Single-player vs CPU AI
- No network code
- No chat functionality (UI shown but not working)
- Simplified win conditions

### Audio (Completely Missing)

No audio from footage analyzed. Would need:
- Bomb place sound
- Explosion sound
- Power-up collection
- Damage/death sounds
- Win/lose music

### Exact Values (Unknown)

- Exact hex colors (sampled but may vary)
- Precise timing values
- Damage calculation formulas
- Score system (if any)
- Menu screens (not shown in footage)
- Configuration options

---

## Future Enhancements

### High Priority

1. **Sound Effects**
   - Add Web Audio API sound generation
   - Bomb placement beep
   - Explosion noise
   - Power-up chime

2. **Additional Power-ups**
   - Health restore (heart)
   - Speed boost (boot)
   - Bomb count increase
   - Shield/invulnerability

3. **Improved AI**
   - Better pathfinding (A* algorithm)
   - Strategic bomb placement
   - Power-up seeking
   - Escape routing from bombs

### Medium Priority

4. **Multiplayer Support**
   - WebSocket server
   - Second player on same keyboard
   - Online matchmaking

5. **Visual Polish**
   - Screen shake on explosion
   - Particle effects
   - Better death animations
   - Transition effects

6. **Additional Game Modes**
   - Time attack
   - Survival mode
   - Custom grid layouts

### Low Priority

7. **Mobile Support**
   - Touch controls
   - Responsive layout

8. **Level Editor**
   - Custom grid design
   - Save/load layouts

9. **Leaderboards**
   - Fastest win times
   - High scores (if implemented)

---

## License

MIT License

Copyright (c) 2024 Teslatron Remake Project

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## Acknowledgments

- Original game: Unknown Java Applet developer (2000s)
- Reverse engineering: Frame-by-frame analysis of gameplay footage
- Recreation: Built with vanilla JavaScript and HTML5 Canvas
- Inspiration: Bomberman series, classic arena combat games

---

## Contact & Contributions

This is a fan recreation for educational purposes. The original game is likely abandonware.

To contribute or report issues:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

**Note**: This project is not affiliated with the original game creators.

---

*Last Updated: February 2024*
*Version: 1.0.0*
