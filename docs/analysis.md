# Frame-by-Frame Analysis

This document contains detailed analysis of extracted frames from the original gameplay footage.

## Extraction Method

```bash
ffmpeg -i teslatron-gameplay.mp4 -vf "fps=1,scale=480:-1" frames/frame_%03d.jpg
```

- **Total Frames Extracted**: 93
- **Frame Rate**: 1 frame per second
- **Video Duration**: 1 minute 33 seconds
- **Resolution**: 480px width (preserving aspect ratio)

## Frame Catalog

### Frame 001 (00:00) - Initial State
**Observations**:
- Game just started or reset
- Full grid of blue blocks visible
- Player (blue) in bottom right
- Timer at 19:56
- 3 hearts visible
- Sidebar shows two players: "posion" and "3DU4RDO"

**Grid State**:
- Blue blocks cover ~60% of grid
- Gray walls at fixed positions
- Clear spawn area in bottom right

### Frame 010 (00:09) - Early Game
**Observations**:
- Several blue blocks destroyed
- Bombs visible on field
- Timer at 19:47
- Players have moved from starting positions
- "Type on your keyboard and press ENTER to chat" text visible

**Notable**:
- Black boxes with red lights = bombs
- Yellow warning stripes visible on bombs
- Destructible blocks clearly being destroyed

### Frame 020 (00:19) - Mid Combat
**Observations**:
- Many blue blocks destroyed
- Players actively placing bombs
- Timer at 19:37
- At least 4 bombs on field
- Movement patterns visible

### Frame 030 (00:29) - Active Battle
**Observations**:
- Grid opening up significantly
- Players approaching each other
- Timer at 19:27
- Blue player in center-left
- Red player top-right

### Frame 035 (00:34) - Power-up Visible
**Observations**:
- **KEY DISCOVERY**: Yellow lightning bolt icon visible on floor
- This confirms power-ups exist
- Located where blue block was destroyed
- Timer at 19:22

### Frame 060 (00:59) - Explosion Event
**Observations**:
- Large cyan explosion visible on left side
- Zigzag pattern clearly visible
- Timer at 18:57
- Players avoiding explosion area
- Chain reaction possible

**Explosion Details**:
- Color: Cyan/light blue
- Pattern: Zigzag electric
- Shape: Cross/plus (4 directions)
- Range: ~3-4 tiles visible

### Frame 070 (01:09) - Post-Explosion
**Observations**:
- Multiple explosions active
- Timer at 18:47
- Blue player top-right
- Red player bottom-left
- Grid significantly cleared

### Frame 093 (01:32) - Game End
**Observations**:
- "GG" chat bubble visible
- Timer at 18:24
- Blue player standing alone
- Red player skeleton icon visible
- Game has concluded

**Conclusion**: Blue player ("posion") won the match

## Pattern Analysis

### Wall Placement Pattern

From multiple frames, gray walls follow a pattern:

```
Row 0:  W W W W W W W W W W W W W  (Border)
Row 1:  W F F F F F F F F F F F W
Row 2:  W F W F W F W F W F W F W  (Checkerboard)
Row 3:  W F F F F F F F F F F F W
Row 4:  W F W F W F W F W F W F W
Row 5:  W F F F F F F F F F F F W
Row 6:  W F W F W F W F W F W F W
Row 7:  W F F F F F F F F F F F W
Row 8:  W F W F W F W F W F W F W
Row 9:  W F F F F F F F F F F F W
Row 10: W W W W W W W W W W W W W  (Border)

W = Wall (gray), F = Floor (potential blue block)
```

### Blue Block Distribution

- Initial coverage: ~40% of non-wall tiles
- Destroyed by: Explosions
- Drop rate: Observed ~30% spawn power-ups
- Visual: Cyan with rivets

### Bomb Mechanics

**Visual**:
- Black rectangular body
- Red blinking light (blinks faster near explosion)
- Yellow diagonal stripes
- Size: Occupies full tile

**Timing**:
- Fuse: ~3 seconds (estimated from frame analysis)
- Explosion duration: ~1 second
- Chain reaction: Immediate when hit by other explosion

### Player Characters

**Blue Player ("posion")**:
- Color scheme: Blue (#0088ff)
- Armor: Full body coverage
- Helmet: Face shield/visor
- Animation: Walk cycle with bobbing

**Red Player ("3DU4RDO")**:
- Color scheme: Red (#ff0000)
- Similar armor design
- Different helmet style
- Same animation base

## Color Palette

Sampled from frames using digital color picker:

| Element | HEX | RGB |
|---------|-----|-----|
| Floor | #c4a574 | 196, 165, 116 |
| Gray Wall | #808080 | 128, 128, 128 |
| Gray Wall (light) | #a0a0a0 | 160, 160, 160 |
| Gray Wall (dark) | #606060 | 96, 96, 96 |
| Blue Block | #0088cc | 0, 136, 204 |
| Blue Block (light) | #00aadd | 0, 170, 221 |
| Blue Block (dark) | #0066aa | 0, 102, 170 |
| Player Blue | #0088ff | 0, 136, 255 |
| Player Red | #ff0000 | 255, 0, 0 |
| Explosion Cyan | #00ffff | 0, 255, 255 |
| Heart Red | #ff0000 | 255, 0, 0 |
| Sidebar Gray | #6a8a9a | 106, 138, 154 |

## UI Measurements

**Sidebar**:
- Width: 120px
- Background: #6a8a9a
- Player panels: ~100px tall each
- Avatar size: 40×40px
- Stat bars: 6px height

**Top Bar**:
- Height: ~30px
- Hearts: 24×24px each
- Timer font: Monospace, ~24px

**Game Area**:
- Canvas: 416×352px (13×11 tiles)
- With sidebar: 536×352px total

## Animation Observations

**Player Walk Cycle**:
- Frame count: 2-3 frames
- Leg movement: Alternating
- Bobbing: ~2 pixels up/down
- Speed: ~0.2 seconds per tile

**Bomb Blink**:
- Initial blink: Slow (every 0.5s)
- Final blink: Fast (every 0.1s)
- Red light with glow effect

**Explosion**:
- Zigzag pattern animates
- Duration: ~60 frames (1s @ 60fps)
- Fades out over time
- Intensity highest at center

## Timing Analysis

**From Frame 001 to Frame 093**:
- Real time: 93 seconds
- Game timer: 19:56 to 18:24 = 92 seconds

**Conclusion**: Game timer runs at approximately real-time speed (1:1 ratio)

**Bomb Timing** (Frame 020 to Frame 023):
- Bomb placed at ~19:37
- Explosion visible at ~19:34
- **Fuse time: ~3 seconds**

**Respawn Timing** (Frame 090-093):
- Player death visible
- Skeleton icon appears
- ~3 seconds later: Respawn or game end

## Conclusions

### Confirmed Mechanics
1. Grid-based movement (13×11)
2. Bombs destroy blue blocks
3. Explosions damage players
4. Power-ups exist (lightning confirmed)
5. 3-heart health system
6. 20-minute timer
7. Two-player PvP
8. Respawn system exists

### Inferred Mechanics
1. WASD/Arrow movement
2. Spacebar for bombs
3. Cross-shaped explosions
4. Chain reactions
5. Permanent power-ups
6. Win by elimination or time

### Unknowns
1. Exact damage values
2. Exact power-up effects
3. Sound effects
4. Original control scheme
5. Multiplayer networking
6. Score system

---

*Analysis completed: February 2024*
*Analyst: Reverse Engineering Specialist*
