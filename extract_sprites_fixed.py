from PIL import Image
import os

# Configuration
FRAMES_DIR = "frames"
ASSETS_DIR = "assets/images/sprites"
RAW_DIR = os.path.join(ASSETS_DIR, "raw_fixed")

# Create output directory
os.makedirs(RAW_DIR, exist_ok=True)

# The frames were extracted at 480px wide (scaled from original 454px)
# Game area: 480 - 120 (sidebar) = 360px
# For 13 tiles: 360 / 13 = 27.69 px per tile
# But we need to extract at the actual visual boundaries

# From analyzing the frames:
# - Sidebar ends at x=120
# - Game area starts at x=120
# - Tiles appear to be approximately 28px each
# - BUT for clean extraction, let's use 32px and adjust positions

TILE_SIZE = 28  # Based on 360/13 calculation
GAME_OFFSET_X = 120

# Sprite definitions with corrected coordinates
sprites_to_extract = {
    # TILES - Extract from frame_001 (initial state)
    "tile-floor": {
        "frame": "frame_001.jpg",
        "coords": (GAME_OFFSET_X + TILE_SIZE, TILE_SIZE),  # Clear floor area
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": False
    },
    "tile-wall": {
        "frame": "frame_001.jpg", 
        "coords": (GAME_OFFSET_X + 2*TILE_SIZE, 0),  # Top border wall
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": False
    },
    "tile-block": {
        "frame": "frame_001.jpg",
        "coords": (GAME_OFFSET_X + 3*TILE_SIZE, 0),  # Blue block
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": False
    },
    
    # PLAYER BLUE - from different frames showing movement
    "player-blue-idle": {
        "frame": "frame_020.jpg",
        "coords": (GAME_OFFSET_X + 8*TILE_SIZE, 1*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    "player-blue-walk1": {
        "frame": "frame_025.jpg",
        "coords": (GAME_OFFSET_X + 4*TILE_SIZE, 5*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    "player-blue-walk2": {
        "frame": "frame_030.jpg",
        "coords": (GAME_OFFSET_X + 4*TILE_SIZE, 6*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    
    # PLAYER RED
    "player-red-idle": {
        "frame": "frame_020.jpg",
        "coords": (GAME_OFFSET_X + 12*TILE_SIZE, 9*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    "player-red-walk1": {
        "frame": "frame_025.jpg",
        "coords": (GAME_OFFSET_X + 8*TILE_SIZE, 8*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    "player-red-walk2": {
        "frame": "frame_030.jpg",
        "coords": (GAME_OFFSET_X + 6*TILE_SIZE, 5*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    
    # BOMB
    "bomb1": {
        "frame": "frame_020.jpg",
        "coords": (GAME_OFFSET_X + 7*TILE_SIZE, 1*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    "bomb2": {
        "frame": "frame_025.jpg",
        "coords": (GAME_OFFSET_X + 4*TILE_SIZE, 2*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    
    # POWERUP
    "powerup-lightning": {
        "frame": "frame_035.jpg",
        "coords": (GAME_OFFSET_X + 2*TILE_SIZE, 8*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    
    # EXPLOSION FRAMES
    "explosion1": {
        "frame": "frame_060.jpg",
        "coords": (GAME_OFFSET_X + 1*TILE_SIZE, 0*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    "explosion2": {
        "frame": "frame_060.jpg",
        "coords": (GAME_OFFSET_X + 1*TILE_SIZE, 1*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    "explosion3": {
        "frame": "frame_070.jpg",
        "coords": (GAME_OFFSET_X + 9*TILE_SIZE, 0*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    },
    "explosion4": {
        "frame": "frame_075.jpg",
        "coords": (GAME_OFFSET_X + 9*TILE_SIZE, 1*TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE),
        "transparent": True
    }
}

def extract_sprite(frame_path, coords, size, output_path, make_transparent=False):
    """Extract a sprite from a frame"""
    try:
        img = Image.open(frame_path)
        x, y = coords
        w, h = size
        
        # Crop the sprite
        sprite = img.crop((x, y, x + w, y + h))
        
        if make_transparent:
            # Convert to RGBA for transparency
            sprite = sprite.convert("RGBA")
            datas = list(sprite.getdata())
            
            # Floor color to use as transparent background
            # From analysis: RGB(183, 152, 121) is the floor
            floor_r, floor_g, floor_b = 183, 152, 121
            tolerance = 30
            
            new_data = []
            for item in datas:
                r, g, b, a = item
                # Check if pixel matches floor color (within tolerance)
                if (abs(r - floor_r) < tolerance and 
                    abs(g - floor_g) < tolerance and 
                    abs(b - floor_b) < tolerance):
                    new_data.append((r, g, b, 0))  # Make transparent
                else:
                    new_data.append(item)
            
            sprite.putdata(new_data)
        
        # Save as PNG
        sprite.save(output_path, "PNG")
        print(f"[OK] {os.path.basename(output_path)}")
        return True
        
    except Exception as e:
        print(f"[ERR] {os.path.basename(output_path)}: {e}")
        return False

def main():
    print("Extracting sprites with corrected coordinates...")
    print(f"Tile size: {TILE_SIZE}px")
    print(f"Game offset: {GAME_OFFSET_X}px")
    print()
    
    success_count = 0
    
    for sprite_name, config in sprites_to_extract.items():
        frame_path = os.path.join(FRAMES_DIR, config["frame"])
        output_path = os.path.join(RAW_DIR, f"{sprite_name}.png")
        
        if extract_sprite(
            frame_path, 
            config["coords"], 
            config["size"], 
            output_path,
            config.get("transparent", False)
        ):
            success_count += 1
    
    print()
    print(f"Extracted {success_count}/{len(sprites_to_extract)} sprites")
    print(f"Output: {RAW_DIR}/")

if __name__ == "__main__":
    main()
