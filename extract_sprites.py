from PIL import Image
import os
import json

# Configuration
FRAMES_DIR = "frames"
ASSETS_DIR = "assets/images/sprites"
RAW_DIR = os.path.join(ASSETS_DIR, "raw")
UPSCALED_DIR = os.path.join(ASSETS_DIR, "upscaled")

# Create directories
os.makedirs(RAW_DIR, exist_ok=True)
os.makedirs(UPSCALED_DIR, exist_ok=True)

# Sprite extraction definitions
# Coordinates based on frame analysis
# Game area starts after sidebar (120px left)
GAME_OFFSET_X = 120
TILE_SIZE = 32

# Sprite extraction map
sprites_to_extract = {
    # Players - different frames showing different poses
    "player-blue-idle": {
        "frame": "frame_020.jpg",
        "coords": (8 * TILE_SIZE + GAME_OFFSET_X, 1 * TILE_SIZE),  # Blue player position
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "player-blue-walk-1": {
        "frame": "frame_025.jpg", 
        "coords": (4 * TILE_SIZE + GAME_OFFSET_X, 5 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "player-blue-walk-2": {
        "frame": "frame_030.jpg",
        "coords": (4 * TILE_SIZE + GAME_OFFSET_X, 6 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "player-red-idle": {
        "frame": "frame_020.jpg",
        "coords": (12 * TILE_SIZE + GAME_OFFSET_X, 9 * TILE_SIZE),  # Red player position
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "player-red-walk-1": {
        "frame": "frame_025.jpg",
        "coords": (8 * TILE_SIZE + GAME_OFFSET_X, 8 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "player-red-walk-2": {
        "frame": "frame_030.jpg",
        "coords": (6 * TILE_SIZE + GAME_OFFSET_X, 5 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    
    # Tiles
    "tile-floor": {
        "frame": "frame_001.jpg",
        "coords": (1 * TILE_SIZE + GAME_OFFSET_X, 1 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "tile-wall-gray": {
        "frame": "frame_001.jpg",
        "coords": (2 * TILE_SIZE + GAME_OFFSET_X, 0 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "tile-block-blue": {
        "frame": "frame_001.jpg",
        "coords": (3 * TILE_SIZE + GAME_OFFSET_X, 0 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    
    # Objects
    "bomb-1": {
        "frame": "frame_020.jpg",
        "coords": (7 * TILE_SIZE + GAME_OFFSET_X, 1 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "bomb-2": {
        "frame": "frame_025.jpg",
        "coords": (4 * TILE_SIZE + GAME_OFFSET_X, 2 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "powerup-lightning": {
        "frame": "frame_035.jpg",
        "coords": (2 * TILE_SIZE + GAME_OFFSET_X, 8 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    
    # Explosion frames
    "explosion-1": {
        "frame": "frame_060.jpg",
        "coords": (1 * TILE_SIZE + GAME_OFFSET_X, 0 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "explosion-2": {
        "frame": "frame_060.jpg",
        "coords": (1 * TILE_SIZE + GAME_OFFSET_X, 1 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "explosion-3": {
        "frame": "frame_070.jpg",
        "coords": (9 * TILE_SIZE + GAME_OFFSET_X, 0 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    },
    "explosion-4": {
        "frame": "frame_075.jpg",
        "coords": (9 * TILE_SIZE + GAME_OFFSET_X, 1 * TILE_SIZE),
        "size": (TILE_SIZE, TILE_SIZE)
    }
}

def extract_sprite(frame_path, coords, size, output_path):
    """Extract a sprite from a frame"""
    try:
        img = Image.open(frame_path)
        x, y = coords
        w, h = size
        
        # Crop the sprite
        sprite = img.crop((x, y, x + w, y + h))
        
        # Make tan/beige background transparent (for player sprites)
        # This is a simple approach - we might need to refine per sprite type
        sprite_rgba = sprite.convert("RGBA")
        datas = sprite_rgba.getdata()
        
        new_data = []
        for item in datas:
            r, g, b, a = item
            # Check if pixel is similar to floor color (tan/beige)
            # Floor color: #c4a574 (196, 165, 116)
            if (abs(r - 196) < 40 and abs(g - 165) < 40 and abs(b - 116) < 40):
                new_data.append((r, g, b, 0))  # Make transparent
            else:
                new_data.append(item)
        
        sprite_rgba.putdata(new_data)
        
        # Save
        sprite_rgba.save(output_path, "PNG")
        print(f"[OK] Extracted: {output_path}")
        return True
        
    except Exception as e:
        print(f"[ERR] Error extracting {output_path}: {e}")
        return False

def main():
    print("Starting sprite extraction...")
    print(f"Source: {FRAMES_DIR}")
    print(f"Output: {RAW_DIR}")
    print()
    
    extracted_count = 0
    failed_count = 0
    
    for sprite_name, config in sprites_to_extract.items():
        frame_path = os.path.join(FRAMES_DIR, config["frame"])
        output_path = os.path.join(RAW_DIR, f"{sprite_name}.png")
        
        if extract_sprite(frame_path, config["coords"], config["size"], output_path):
            extracted_count += 1
        else:
            failed_count += 1
    
    print()
    print(f"Extraction complete!")
    print(f"Success: {extracted_count}")
    print(f"Failed: {failed_count}")
    
    # Create a manifest file
    manifest = {
        "sprites": list(sprites_to_extract.keys()),
        "tileSize": TILE_SIZE,
        "count": extracted_count
    }
    
    with open(os.path.join(ASSETS_DIR, "manifest.json"), "w") as f:
        json.dump(manifest, f, indent=2)
    
    print(f"\nManifest saved to {ASSETS_DIR}/manifest.json")

if __name__ == "__main__":
    main()
