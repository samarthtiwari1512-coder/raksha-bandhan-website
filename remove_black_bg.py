import sys
from PIL import Image

def remove_black_background(input_path, output_path, threshold=20):
    img = Image.open(input_path).convert("RGBA")
    data = img.getdata()
    
    new_data = []
    for item in data:
        # Get RGB values
        r, g, b, a = item
        # If the pixel is very dark (close to black), make it transparent
        if r < threshold and g < threshold and b < threshold:
            new_data.append((r, g, b, 0)) # transparent
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    remove_black_background("public/rakhi-hero.png", "public/rakhi-transparent.png", threshold=35)
    print("Created public/rakhi-transparent.png")
