import os
import json
import glob
from pathlib import Path

# Try importing PIL, if it fails we might need to install it
try:
    from PIL import Image
    from pillow_heif import register_heif_opener
    register_heif_opener()
except ImportError:
    print("Please run: pip install pillow pillow-heif")
    exit(1)

INPUT_DIR = Path("d:/Garbage/TheFluffyKnots/Images")
OUTPUT_DIR = Path("d:/Garbage/TheFluffyKnots/frontend/public/images/products")

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

def process_images():
    images = list(INPUT_DIR.glob("*.*"))
    images.sort()
    
    processed_images = []
    
    for i, img_path in enumerate(images):
        if img_path.suffix.lower() in [".heic", ".jpg", ".jpeg", ".png"]:
            print(f"Processing {img_path.name}...")
            try:
                img = Image.open(img_path)
                out_name = f"product_{i+1:03d}.jpg"
                out_path = OUTPUT_DIR / out_name
                
                # Convert to RGB (in case of RGBA or something) and save
                img.convert("RGB").save(out_path, "JPEG", quality=85)
                processed_images.append(out_name)
            except Exception as e:
                print(f"Failed to process {img_path.name}: {e}")
                
    # Group them into dummy products
    products = []
    
    product_names = [
        "Soft Bunny Plushie",
        "Chubby Bear Keychain",
        "Pastel Frog Amigurumi",
        "Mini Octopus Toy",
        "Cozy Cat Plush",
        "Baby Turtle Keychain",
        "Sleepy Moon Decor",
        "Fluffy Sheep Toy"
    ]
    
    images_per_product = max(1, len(processed_images) // len(product_names))
    
    for idx, name in enumerate(product_names):
        start_idx = idx * images_per_product
        end_idx = min(start_idx + images_per_product, len(processed_images))
        
        # for the last product, take whatever is left
        if idx == len(product_names) - 1:
            end_idx = len(processed_images)
            
        group = processed_images[start_idx:end_idx]
        
        if not group:
            continue
            
        product = {
            "id": f"prod_{idx+1}",
            "name": name,
            "price": 24.99 if "Plush" in name or "Toy" in name else 14.99,
            "category": "Keychains" if "Keychain" in name else "Plush Toys",
            "images": [f"/images/products/{img}" for img in group],
            "description": f"Adorable handmade {name.lower()} crafted with premium soft yarn. Perfect for gifting or keeping for yourself! Every stitch is made with love.",
            "care_instructions": "Hand wash gently with mild soap and warm water. Air dry. Do not machine wash.",
            "material": "100% Premium Milk Cotton Yarn",
            "size": "Approx. 4-6 inches tall depending on the product.",
            "in_stock": True,
            "reviews": 5.0
        }
        products.append(product)
        
    data_dir = Path("d:/Garbage/TheFluffyKnots/frontend/src/data")
    data_dir.mkdir(parents=True, exist_ok=True)
    
    with open(data_dir / "products.json", "w") as f:
        json.dump(products, f, indent=2)
        
    print(f"Total processed images: {len(processed_images)}")
    print(f"Products created: {len(products)}")
    print("Done!")

if __name__ == "__main__":
    process_images()
