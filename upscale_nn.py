from PIL import Image
import os
import glob

# Configuration
RAW_DIR = "assets/images/sprites/raw"
UPSCALED_DIR = "assets/images/sprites/upscaled"
SCALE_FACTOR = 2  # 32x32 -> 64x64

# Create upscaled directory
os.makedirs(UPSCALED_DIR, exist_ok=True)

def upscale_nearest_neighbor(input_path, output_path, scale=2):
    """Upscale using nearest neighbor (best for pixel art)"""
    try:
        img = Image.open(input_path)
        
        # Calculate new size
        new_width = img.width * scale
        new_height = img.height * scale
        
        # Resize with NEAREST (preserves hard edges/pixels)
        upscaled = img.resize((new_width, new_height), Image.NEAREST)
        
        # Save
        upscaled.save(output_path, "PNG")
        
        return True
    except Exception as e:
        print(f"Error: {e}")
        return False

def main():
    print("Upscale Sprites - Nearest Neighbor (Pixel Art)")
    print(f"Scale: {SCALE_FACTOR}x (32x32 -> 64x64)")
    print(f"Algorithm: NEAREST (preserves pixels)")
    print()
    
    # Get all PNG files
    png_files = sorted(glob.glob(os.path.join(RAW_DIR, "*.png")))
    
    if not png_files:
        print("[ERR] No PNG files found in raw directory")
        return
    
    print(f"Found {len(png_files)} sprites to upscale")
    print()
    
    success_count = 0
    
    for png_file in png_files:
        filename = os.path.basename(png_file)
        output_path = os.path.join(UPSCALED_DIR, filename)
        
        if upscale_nearest_neighbor(png_file, output_path, SCALE_FACTOR):
            print(f"[OK] {filename}")
            success_count += 1
        else:
            print(f"[ERR] {filename}")
    
    print()
    print(f"Complete! Upscaled {success_count}/{len(png_files)} sprites")
    print(f"Output: {UPSCALED_DIR}/")

if __name__ == "__main__":
    main()
