from PIL import Image
import os

def remove_background(input_path, output_path, threshold=30):
    """
    Simpler background removal using Pillow.
    Works best for objects on solid backgrounds (black/white).
    """
    if not os.path.exists(input_path):
        print(f"Xato: {input_path} topilmadi.")
        return

    print(f"Ishlov berilmoqda: {input_path}...")
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    new_data = []
    for item in datas:
        # Check if color is close to black (0,0,0)
        # Threshold decides how aggressive the removal is
        if item[0] < threshold and item[1] < threshold and item[2] < threshold:
            new_data.append((255, 255, 255, 0)) # Fully transparent
        else:
            new_data.append(item)

    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"Tayyor! Saqlandi: {output_path}")

if __name__ == "__main__":
    input_file = "fonus.jpg"
    output_file = "fonus_no_bg.png"
    
    # Thresholdni rasmga qarab o'zgartirishingiz mumkin (0-255)
    remove_background(input_file, output_file, threshold=40)
