from PIL import Image, ImageDraw, ImageFont
import math

# We can render high-resolution PNG lockups with PIL
# Let's create an ultra-clean, high-resolution vector/raster renderer for the logo mark and typography

W, H = 800, 240
# Colors
bg_color = (6, 6, 10)       # #06060a
mint_bright = (92, 242, 176) # #5CF2B0
emerald_mid = (16, 185, 129) # #10B981
emerald_dark = (5, 150, 105) # #059669
text_cream = (244, 250, 246) # #F4FAF6
text_muted = (122, 154, 145) # #7A9A91

img = Image.new('RGB', (W, H), bg_color)
draw = ImageDraw.Draw(img)

# Try loading system font or fallback
try:
    font_bold_lg = ImageFont.truetype("arialbd.ttf", 42)
    font_med_lg = ImageFont.truetype("arial.ttf", 42)
    font_sub = ImageFont.truetype("arialbd.ttf", 16)
    font_sub_light = ImageFont.truetype("arial.ttf", 15)
except Exception:
    font_bold_lg = ImageFont.load_default()
    font_med_lg = ImageFont.load_default()
    font_sub = ImageFont.load_default()
    font_sub_light = ImageFont.load_default()

# Let's draw the Logo Icon on left (X: 60..180, Y: 50..190)
icon_cx, icon_cy = 120, 120
icon_r = 50

# 1. Subtle ambient radial glow behind icon
for r in range(70, 20, -2):
    alpha = int(25 * (1 - r/70))
    glow_col = (int(92*alpha/255), int(242*alpha/255), int(176*alpha/255))
    # Additive blend
    # draw soft circle

# 2. Modern Hexagonal Shield with rounded vertexes & emerald gradient
pts_hex = []
for i in range(6):
    angle = math.radians(60 * i - 30)
    px = icon_cx + icon_r * math.cos(angle)
    py = icon_cy + icon_r * math.sin(angle)
    pts_hex.append((px, py))

draw.polygon(pts_hex, outline=(30, 80, 65), width=2)

# 3. Geometric A-Peak (Ascending AI Intelligence Blade)
pts_a_outer = [
    (icon_cx, icon_cy - 40),
    (icon_cx + 34, icon_cy + 30),
    (icon_cx + 18, icon_cy + 30),
    (icon_cx, icon_cy - 6),
    (icon_cx - 18, icon_cy + 30),
    (icon_cx - 34, icon_cy + 30)
]
draw.polygon(pts_a_outer, fill=mint_bright)

# 4. Interlocking S-Data Wave (Software Architecture Ribbon)
pts_s = [
    (icon_cx - 24, icon_cy + 8),
    (icon_cx - 8, icon_cy - 12),
    (icon_cx + 14, icon_cy - 12),
    (icon_cx + 26, icon_cy + 2),
    (icon_cx + 12, icon_cy + 18),
    (icon_cx - 10, icon_cy + 20),
    (icon_cx + 22, icon_cy + 34),
    (icon_cx - 4, icon_cy + 34)
]
# Draw smooth curve / polygon
draw.line([(icon_cx - 28, icon_cy + 14), (icon_cx - 10, icon_cy - 16), (icon_cx + 16, icon_cy - 16), 
           (icon_cx + 28, icon_cy), (icon_cx + 10, icon_cy + 16), (icon_cx - 16, icon_cy + 18), 
           (icon_cx - 22, icon_cy + 32), (icon_cx + 28, icon_cy + 32)], fill=emerald_mid, width=8)

# 5. Central Intelligence Node
draw.ellipse([icon_cx - 6, icon_cy - 6, icon_cx + 6, icon_cy + 6], fill=(255, 255, 255), outline=mint_bright, width=2)
draw.line([icon_cx, icon_cy - 6, icon_cx, icon_cy - 36], fill=(255, 255, 255), width=2)

# --- TYPOGRAPHY ---
# "AI Softech Solutions"
text_x = 210
# Line 1: AI (Mint) + SOFTECH (Cream Bold) + SOLUTIONS (Teal Regular)
draw.text((text_x, 82), "AI", font=font_bold_lg, fill=mint_bright)
draw.text((text_x + 62, 82), "SOFTECH", font=font_bold_lg, fill=text_cream)
draw.text((text_x + 295, 84), "SOLUTIONS", font=font_med_lg, fill=text_muted)

# Line 2: Tagline Subtitle: INTELLIGENT TECHNOLOGY • ADVANCED SOFTWARE
draw.text((text_x + 2, 140), "INTELLIGENT TECHNOLOGY  •  ADVANCED SOFTWARE", font=font_sub, fill=(122, 154, 145))

img.save('scratch/logo_lockup_preview.png')
print("Preview rendered to scratch/logo_lockup_preview.png")
