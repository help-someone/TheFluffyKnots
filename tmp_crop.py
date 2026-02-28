import base64, os
from io import BytesIO

try:
    from PIL import Image
    svg_path = r'd:\Garbage\TheFluffyKnots\frontend\public\logo.svg'
    with open(svg_path, 'r') as f: 
        content = f.read()

    start = content.find('base64,') + 7
    end = content.find('\"', start)
    b64_data = content[start:end]
    
    img_data = base64.b64decode(b64_data)
    img = Image.open(BytesIO(img_data)).convert('RGBA')
    
    data = img.getdata()
    new_data = []
    
    # Simple thresholding to make white background transparent
    for item in data:
        # Check if the pixel is white or very close to white
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            new_data.append((255, 255, 255, 0)) # Fully transparent
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    
    # Get the bounding box of non-transparent areas
    bbox = img.getbbox()
    if bbox: 
        img = img.crop(bbox)
        
    img.save(r'd:\Garbage\TheFluffyKnots\frontend\public\logo_cropped.png')
    print('SUCCESS: Created transparent cropped PNG.')
except Exception as e:
    print('ERROR:', e)
