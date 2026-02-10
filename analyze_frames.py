from PIL import Image
import os

# Let's analyze the frames to find exact sprite positions
FRAMES_DIR = "frames"

# Frame 001 has the initial grid - let's analyze it
frame_path = os.path.join(FRAMES_DIR, "frame_001.jpg")
img = Image.open(frame_path)

print(f"Frame size: {img.size}")
print(f"Mode: {img.mode}")

# Looking at the frame:
# - Left sidebar: ~120px
# - Game area starts at x=120
# - The game area is 13 tiles wide, 11 tiles tall
# - Total width of game area: img.width - 120

game_width = img.width - 120
print(f"\nGame area width: {game_width}")
print(f"Calculated tile size: {game_width / 13}")

# Let's sample specific pixels to find exact boundaries
# The first gray wall should be at the top left of game area after border
# Let's check pixel colors at various positions

def get_pixel_color(img, x, y):
    try:
        pixel = img.getpixel((x, y))
        if isinstance(pixel, tuple):
            return pixel[:3]  # Return RGB
        return pixel
    except:
        return None

print("\n=== Analyzing tile boundaries ===")
print("\nLeft sidebar end ~ pixel 120")

# Check pixels along x=130 (just after sidebar) at different y positions
print("\nVertical scan at x=130 (first game column):")
for y in range(0, min(400, img.height), 32):
    color = get_pixel_color(img, 130, y)
    print(f"  y={y}: RGB{color}")

# Check horizontal positions to find tile width
print("\nHorizontal scan at y=50 (top area):")
for x in range(120, min(600, img.width), 32):
    color = get_pixel_color(img, x, 50)
    print(f"  x={x}: RGB{color}")

# Now let's manually identify the exact coordinates of key elements
print("\n=== Manual coordinate verification ===")

# Based on visual analysis of frame_001.jpg:
# The grid appears to start at x=120 (after sidebar)
# Let's check the pattern

# Sample the corner of a gray wall
wall_x = 120 + 64  # 2 tiles in
wall_y = 64       # 2 tiles down
print(f"\nSample at suspected wall position ({wall_x}, {wall_y}):")
print(f"  Color: {get_pixel_color(img, wall_x, wall_y)}")

# Sample floor
floor_x = 120 + 32  # 1 tile in
floor_y = 32       # 1 tile down
print(f"\nSample at suspected floor position ({floor_x}, {floor_y}):")
print(f"  Color: {get_pixel_color(img, floor_x, floor_y)}")

# Sample blue block
block_x = 120 + 96  # 3 tiles in
block_y = 32       # 1 tile down
print(f"\nSample at suspected blue block position ({block_x}, {block_y}):")
print(f"  Color: {get_pixel_color(img, block_x, block_y)}")

print("\n=== Recommendations ===")
print(f"Actual tile size appears to be: 32 pixels")
print(f"Game area starts at x=120")
print(f"Game area: 13x11 tiles = {13*32}x{11*32} pixels")
print(f"Expected game area size: 416x352")
print(f"Actual frame size: {img.size}")
