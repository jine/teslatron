from PIL import Image
import os

FRAMES_DIR = "frames"

# Let's carefully analyze where things actually are
frame = Image.open(os.path.join(FRAMES_DIR, "frame_001.jpg"))

print("Frame 001 Analysis")
print(f"Size: {frame.size}")
print()

# Let's find the actual game area by looking for the blue window border
# The game window has a blue title bar and borders

# Find left edge of game area (where blue sidebar meets tan game area)
# Look at row 50, find where tan color starts
row = 50
tan_color = (196, 165, 116)  # Approximate floor color

for x in range(0, frame.width):
    pixel = frame.getpixel((x, row))[:3]
    # Check for tan/beige (floor)
    if pixel[0] > 170 and pixel[1] > 140 and pixel[2] < 130:
        print(f"Floor color found at x={x}")
        break

# Now let's look for the grid pattern
# Gray walls should be at regular intervals
print("\nScanning for tile pattern...")

# Check pixels along y=50 starting from x=120
print("\nPixels at y=50 (tan row):")
for x in range(100, 250, 10):
    pixel = frame.getpixel((x, 50))[:3]
    print(f"  x={x}: {pixel}")

# The game appears to start after the sidebar
# Let's look for the first gray wall
print("\nLooking for first wall at y=50:")
for x in range(120, 250, 5):
    pixel = frame.getpixel((x, 50))[:3]
    # Gray is around (128, 128, 128)
    if abs(pixel[0] - 128) < 30 and abs(pixel[1] - 128) < 30 and abs(pixel[2] - 128) < 30:
        print(f"  Gray wall at x={x}: {pixel}")

# Let's look for blue blocks
print("\nLooking for blue blocks:")
for x in range(120, 400, 10):
    for y in range(50, 150, 10):
        pixel = frame.getpixel((x, y))[:3]
        # Blue block color is around (0, 136, 204)
        if pixel[2] > 180 and pixel[0] < 50:
            print(f"  Blue at x={x}, y={y}: {pixel}")

# Let me manually identify the grid by checking a specific region
print("\n=== Manual grid identification ===")
print("Checking x=148, y=28 (where I thought floor was):")
print(f"  Pixel: {frame.getpixel((148, 28))[:3]}")

print("\nChecking x=120, y=28:")
print(f"  Pixel: {frame.getpixel((120, 28))[:3]}")

print("\nChecking x=120, y=50:")
print(f"  Pixel: {frame.getpixel((120, 50))[:3]}")

# Let me check frame_020 for player positions
print("\n=== Frame 020 Analysis (has players) ===")
frame20 = Image.open(os.path.join(FRAMES_DIR, "frame_020.jpg"))

# Look for blue player
print("\nScanning for blue player (frame 020):")
for x in range(120, frame20.width, 10):
    for y in range(0, frame20.height, 10):
        pixel = frame20.getpixel((x, y))[:3]
        # Blue armor color
        if pixel[2] > 200 and pixel[0] < 50 and pixel[1] > 100:
            print(f"  Blue at x={x}, y={y}: {pixel}")
