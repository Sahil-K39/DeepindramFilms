import cv2
import glob
import os
import shutil
from tqdm import tqdm

def enhance_frames(source_dir, backup_dir):
    print(f"Backing up original frames to {backup_dir}...")
    if not os.path.exists(backup_dir):
        shutil.copytree(source_dir, backup_dir)

    print(f"Enhancing frames in {source_dir}...")
    files = glob.glob(os.path.join(source_dir, "*.jpg"))
    files.sort()

    for file in tqdm(files, desc="Denoising"):
        # Load image
        img = cv2.imread(file)
        if img is None:
            continue
        
        # Apply OpenCV Fast Non-Local Means Denoising to remove JPG/ISO film grain
        # h=10 (luminance filter strength), hColor=10 (chroma filter strength)
        # templateWindowSize=7, searchWindowSize=21
        denoised = cv2.fastNlMeansDenoisingColored(img, None, 10, 10, 7, 21)
        
        # Apply a subtle contrast stretch to pop the camera details (Alpha=1.05, Beta=0)
        enhanced = cv2.convertScaleAbs(denoised, alpha=1.05, beta=0)

        # Save the image BACK into the same location over the original (so Next.js serves it)
        cv2.imwrite(file, enhanced, [int(cv2.IMWRITE_JPEG_QUALITY), 95])
        
    print("Enhancement complete! Refresh your browser to view the clean frames.")

if __name__ == "__main__":
    source = "public/camera"
    backup = "public/camera_original"
    
    if not os.path.exists(source):
        print("Camera directory not found!")
    else:
        enhance_frames(source, backup)
