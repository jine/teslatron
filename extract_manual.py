from PIL import Image
import os

# Configuration - based on actual frame analysis
FRAMES_DIR = "frames"
OUTPUT_DIR = "assets/images/sprites/extracted"

# From analysis:
# - Frame size: 480x381
# - Game area starts at x=120 (where floor color begins)
# - Floor color: RGB(183, 152, 121)
# - Original tile size was ~25.7px, scaled to ~27.7px
# - We'll use 28px tiles and adjust positions manually

os.makedirs(OUTPUT_DIR, exist_ok=True)

# Manual coordinate definitions based on visual inspection
# Format: (frame_file, x, y, width, height, name, transparent)
sprites = [
    # TILES from frame_001
    # Floor - look for solid tan/beige area
    ("frame_001.jpg", 148, 78, 28, 28, "tile-floor", False),
    # Wall gray - look for gray block with rivets
    ("frame_001.jpg", 204, 78, 28, 28, "tile-wall", False),
    # Blue block
    ("frame_001.jpg", 120, 90, 28, 28, "tile-block", False),
    
    # PLAYERS from frame_020 (has clear player positions)
    # Blue player - look for blue character
    ("frame_020.jpg", 148, 34, 28, 28, "player-blue-idle", True),
    # Red player
    ("frame_020.jpg", 424, 242, 28, 28, "player-red-idle", True),
    
    # More player frames from different positions
    ("frame_025.jpg", 148, 130, 28, 28, "player-blue-walk1", True),
    ("frame_030.jpg", 148, 158, 28, 28, "player-blue-walk2", True),
    ("frame_025.jpg", 260, 214, 28, 28, "player-red-walk1", True),
    ("frame_030.jpg", 204, 130, 28, 28, "player-red-walk2", True),
    
    # BOMBS
    ("frame_020.jpg", 204, 34, 28, 28, "bomb1", True),
    ("frame_025.jpg", 148, 58, 28, 28, "bomb2", True),
    
    # POWERUP
    ("frame_035.jpg", 176, 218, 28, 28, "powerup-lightning", True),
    
    # EXPLOSIONS
    ("frame_060.jpg", 148, 6, 28, 28, "explosion1", True),
    ("frame_060.jpg", 148, 34, 28, 28, "explosion2", True),
    ("frame_070.jpg", 316, 6, 28, 28, "explosion3", True),
    ("frame_075.jpg", 316, 34, 28, 28, "explosion4", True),
]

def extract_sprite(frame_path, x, y, w, h, output_path, make_transparent=False):
    """Extract a sprite and optionally make floor color transparent"""
    try:
        img = Image.open(frame_path)
        sprite = img.crop((x, y, x + w, y + h))
        
        if make_transparent:
            sprite = sprite.convert("RGBA")
            datas = list(sprite.getdata())
            
            # Floor color: RGB(183, 152, 121)
            floor_r, floor_g, floor_b = 183, 152, 121
            tolerance = 35
            
            new_data = []
            for item in datas:
                r, g, b, a = item
                # Check if close to floor color
                if (abs(r - floor_r) < tolerance and 
                    abs(g - floor_g) < tolerance and 
                    abs(b - floor_b) < tolerance):
                    new_data.append((r, g, b, 0))
                else:
                    new_data.append(item)
            
            sprite.putdata(new_data)
        
        sprite.save(output_path, "PNG")
        return True
    except Exception as e:
        print(f"Error: {e}")
        return False

# Extract all sprites
print("Extracting sprites with manual coordinates...")
print(f"Output: {OUTPUT_DIR}/")
print()

for frame_file, x, y, w, h, name, transparent in sprites:
    frame_path = os.path.join(FRAMES_DIR, frame_file)
    output_path = os.path.join(OUTPUT_DIR, f"{name}.png")
    
    if extract_sprite(frame_path, x, y, w, h, output_path, transparent):
        print(f"[OK] {name}.png")
    else:
        print(f"[ERR] {name}.png")

print()
print("Extraction complete!")
print(f"Total sprites: {len(sprites)}")
