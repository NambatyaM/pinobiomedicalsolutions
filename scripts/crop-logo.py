#!/usr/bin/env python3
"""Crop the circular logo from the PINO business card image."""
from PIL import Image, ImageDraw
import os

# Open the logo image (pino 1.jpeg has the circular logo on the left)
img = Image.open("/home/z/my-project/upload/pino 1.jpeg")
print(f"Original size: {img.size}")
print(f"Mode: {img.mode}")

w, h = img.size
# The logo circle is on the left side of the card. Tighter crop ~33%
left_crop_w = int(w * 0.33)
left_section = img.crop((0, 0, left_crop_w, h))

# Save the left section first to inspect
left_section.save("/home/z/my-project/public/logo-section.png")
print(f"Left section saved: {left_section.size}")

# Now crop just the circle - it's roughly centered in the left section
# Circle diameter is ~80% of left section height
ls_w, ls_h = left_section.size
circle_size = int(ls_h * 0.85)
circle_x = (ls_w - circle_size) // 2
circle_y = (ls_h - circle_size) // 2

# Crop with some padding
pad = int(circle_size * 0.05)
crop_box = (
    max(0, circle_x - pad),
    max(0, circle_y - pad),
    min(ls_w, circle_x + circle_size + pad),
    min(ls_h, circle_y + circle_size + pad),
)
logo_crop = left_section.crop(crop_box)
print(f"Logo crop size: {logo_crop.size}")

# Make it square by padding if needed
lw, lh = logo_crop.size
side = max(lw, lh)
square = Image.new("RGB", (side, side), (255, 255, 255))
square.paste(logo_crop, ((side - lw) // 2, (side - lh) // 2))

# Resize to a good size for web
final_size = 400
square = square.resize((final_size, final_size), Image.LANCZOS)
square.save("/home/z/my-project/public/logo-cropped.png", "PNG", quality=95)
print(f"Final logo saved: {square.size}")

# Also create a favicon version
fav = square.resize((64, 64), Image.LANCZOS)
fav.save("/home/z/my-project/public/logo-icon.png", "PNG", quality=95)
print("Favicon version saved")
