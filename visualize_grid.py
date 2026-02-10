from PIL import Image
import os

# Let's create a visual reference by marking up a frame
FRAMES_DIR = "frames"
frame = Image.open(os.path.join(FRAMES_DIR, "frame_001.jpg"))

# Create a copy to draw on
marked = frame.copy()
pixels = marked.load()

# Draw vertical lines every 28 pixels starting from x=120
# Based on analysis showing game starts around x=120
for x in range(120, frame.width, 28):
    for y in range(frame.height):
        pixels[x, y] = (255, 0, 0)  # Red lines

# Draw horizontal lines every 28 pixels
for y in range(0, frame.height, 28):
    for x in range(frame.width):
        pixels[x, y] = (255, 0, 0)

# Save marked frame
marked.save("frame_001_grid.png")
print("Saved frame_001_grid.png with grid overlay")
print("Grid starts at x=120, tile size 28px")
print()

# Now let's identify what's at each grid position
print("Grid contents (column, row -> type):")
for row in range(11):  # 11 rows
    y = row * 28
    for col in range(13):  # 13 columns
        x = 120 + col * 28
        if x + 14 < frame.width and y + 14 < frame.height:
            # Sample center of tile
            pixel = frame.getpixel((x + 14, y + 14))
            r, g, b = pixel[:3]
            
            # Identify type by color
            if r > 170 and g > 140 and b < 130:
                tile_type = "FLOOR"
            elif abs(r - 128) < 40 and abs(g - 128) < 40 and abs(b - 128) < 40:
                tile_type = "WALL"
            elif b > 180 and r < 50:
                tile_type = "BLOCK"
            else:
                tile_type = f"UNK({r},{g},{b})"
            
            if col == 0:
                print(f"Row {row}: ", end="")
            print(f"[{tile_type:8}] ", end="")
    print()
