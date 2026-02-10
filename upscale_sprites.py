import subprocess
import os
import glob

# Configuration
RAW_DIR = "assets/images/sprites/raw"
UPSCALED_DIR = "assets/images/sprites/upscaled"
UPSCAYL_PATH = r"C:\Program Files\Upscayl\Upscayl.exe"

# Create upscaled directory
os.makedirs(UPSCALED_DIR, exist_ok=True)

def upscale_image(input_path, output_path):
    """Upscale an image using Upscayl CLI"""
    try:
        # Upscayl CLI command
        # Scale factor 2x (32x32 -> 64x64)
        cmd = [
            UPSCAYL_PATH,
            "-i", input_path,
            "-o", output_path,
            "-s", "2"  # 2x scale
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        
        if result.returncode == 0:
            print(f"[OK] Upscaled: {os.path.basename(input_path)} -> {os.path.basename(output_path)}")
            return True
        else:
            print(f"[ERR] Failed to upscale {os.path.basename(input_path)}: {result.stderr}")
            return False
            
    except subprocess.TimeoutExpired:
        print(f"[ERR] Timeout upscaling {os.path.basename(input_path)}")
        return False
    except Exception as e:
        print(f"[ERR] Error upscaling {os.path.basename(input_path)}: {e}")
        return False

def main():
    print("Starting sprite upscaling...")
    print(f"Source: {RAW_DIR}")
    print(f"Output: {UPSCALED_DIR}")
    print(f"Upscayl: {UPSCAYL_PATH}")
    print()
    
    # Check if Upscayl exists
    if not os.path.exists(UPSCAYL_PATH):
        print(f"[ERR] Upscayl not found at: {UPSCAYL_PATH}")
        print("Please install Upscayl or update the path in this script.")
        return
    
    # Get all PNG files
    png_files = sorted(glob.glob(os.path.join(RAW_DIR, "*.png")))
    
    if not png_files:
        print("[ERR] No PNG files found in raw directory")
        return
    
    print(f"Found {len(png_files)} sprites to upscale")
    print()
    
    success_count = 0
    failed_count = 0
    
    for png_file in png_files:
        filename = os.path.basename(png_file)
        output_path = os.path.join(UPSCALED_DIR, filename)
        
        # Skip if already upscaled
        if os.path.exists(output_path):
            print(f"[SKIP] Already exists: {filename}")
            success_count += 1
            continue
        
        if upscale_image(png_file, output_path):
            success_count += 1
        else:
            failed_count += 1
    
    print()
    print(f"Upscaling complete!")
    print(f"Success: {success_count}")
    print(f"Failed: {failed_count}")
    
    if failed_count > 0:
        print("\nNote: If Upscayl CLI doesn't work, you may need to:")
        print("1. Install Upscayl from https://upscayl.org/")
        print("2. Or manually upscale using the GUI version")

if __name__ == "__main__":
    main()
