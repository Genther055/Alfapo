import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

os.makedirs("public/images/products/square", exist_ok=True)

# 1. Load official transparent Alfa & Omega gold crest
crest_path = "public/images/branding/ao-gold-crest-trans.png"
ao_crest = Image.open(crest_path).convert("RGBA")

def add_corner_badge(img, size=110, margin=24, opacity=0.92):
    """Adds the official gold crest in the top-right corner with a soft shadow."""
    crest_resized = ao_crest.resize((size, size), Image.Resampling.LANCZOS)
    x = img.width - size - margin
    y = margin
    
    # Shadow
    shadow = Image.new("RGBA", (size + 20, size + 20), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.ellipse([10, 10, size + 10, size + 10], fill=(0, 0, 0, int(90 * opacity)))
    shadow = shadow.filter(ImageFilter.GaussianBlur(6))
    
    img.paste(shadow, (x - 10, y - 10), shadow)
    
    if opacity < 1.0:
        r, g, b, a = crest_resized.split()
        a = a.point(lambda p: int(p * opacity))
        crest_resized = Image.merge("RGBA", (r, g, b, a))
        
    img.paste(crest_resized, (x, y), crest_resized)
    return img

def square_crop_resize(img, target_size=800, box=None):
    if box:
        img = img.crop(box)
    w, h = img.size
    min_dim = min(w, h)
    left = (w - min_dim) // 2
    top = (h - min_dim) // 2
    img = img.crop((left, top, left + min_dim, top + min_dim))
    return img.resize((target_size, target_size), Image.Resampling.LANCZOS)

# -------------------------------------------------------------
# 1. Business Cards (promo-business-cards.jpg)
# -------------------------------------------------------------
print("Creating 1. promo-business-cards.jpg...")
bc_source = "D:/Telegram Desktop/EV Polygraphy/Images/Polygraphy/BusinessCard/gallery_image_2gUipXl2jR.jpg"
if os.path.exists(bc_source):
    bc_img = Image.open(bc_source).convert("RGBA")
    bc_img = square_crop_resize(bc_img, 800)
else:
    bc_img = Image.open("C:/Users/shynd/.gemini/antigravity/brain/71058b35-6439-484d-a902-4475dcb44cdc/alfa_omega_stationery_mockup_1795706147914.jpg").convert("RGBA")
    bc_img = square_crop_resize(bc_img, 800, box=(400, 150, 1150, 768))

card_crest = ao_crest.resize((150, 150), Image.Resampling.LANCZOS)
bc_img.paste(card_crest, (325, 300), card_crest)
bc_img = add_corner_badge(bc_img)
bc_img.convert("RGB").save("public/images/products/square/promo-business-cards.jpg", quality=95)

# -------------------------------------------------------------
# 2. Flyers (promo-flyers.jpg)
# -------------------------------------------------------------
print("Creating 2. promo-flyers.jpg...")
flyer_source = "D:/Telegram Desktop/EV Polygraphy/Images/Polygraphy/Flyers/gallery_image_0mzUOgJRa6.jpg"
if os.path.exists(flyer_source):
    flyer_img = Image.open(flyer_source).convert("RGBA")
    flyer_img = square_crop_resize(flyer_img, 800)
else:
    flyer_img = Image.open("public/images/products/square/stationery-mockup.jpg").convert("RGBA")

flyer_crest = ao_crest.resize((140, 140), Image.Resampling.LANCZOS)
flyer_img.paste(flyer_crest, (330, 240), flyer_crest)
flyer_img = add_corner_badge(flyer_img)
flyer_img.convert("RGB").save("public/images/products/square/promo-flyers.jpg", quality=95)

# -------------------------------------------------------------
# 3. Hangers (promo-hangers.jpg)
# -------------------------------------------------------------
print("Creating 3. promo-hangers.jpg...")
hanger_source = "public/images/products/square/alfa-omega-bottle-hanger.jpg"
if os.path.exists(hanger_source):
    hanger_img = Image.open(hanger_source).convert("RGBA")
    hanger_img = add_corner_badge(hanger_img)
    hanger_img.convert("RGB").save("public/images/products/square/promo-hangers.jpg", quality=95)

# -------------------------------------------------------------
# 4. Wobblers & Shelf-talkers (promo-wobblers.jpg)
# -------------------------------------------------------------
print("Creating 4. promo-wobblers.jpg...")
# Realistic photo base from retail / stationery table
photo_table = "D:/Telegram Desktop/EV Polygraphy/Images/Polygraphy/PostCards/gallery_image_GuBCHLwUIr.jpg"
if os.path.exists(photo_table):
    wob_bg = Image.open(photo_table).convert("RGBA")
    wob_bg = square_crop_resize(wob_bg, 800)
    # Slight darken
    enhancer = ImageEnhance.Brightness(wob_bg)
    wob_bg = enhancer.enhance(0.92)
else:
    wob_bg = Image.new("RGBA", (800, 800), (235, 230, 220, 255))

w_draw = ImageDraw.Draw(wob_bg)

# Shelf talker strip along shelf edge (y=570 to 660)
w_draw.rectangle([60, 580, 740, 660], fill=(255, 255, 255, 245), outline=(218, 165, 32, 230), width=3)
st_crest = ao_crest.resize((65, 65), Image.Resampling.LANCZOS)
wob_bg.paste(st_crest, (80, 588), st_crest)

# Translucent flexible wobbler arm
arm = Image.new("RGBA", (800, 800), (0, 0, 0, 0))
arm_draw = ImageDraw.Draw(arm)
arm_draw.line([(400, 580), (410, 480), (385, 420), (400, 340)], fill=(255, 255, 255, 140), width=24)
arm_draw.line([(398, 580), (408, 480), (383, 420), (398, 340)], fill=(200, 225, 245, 90), width=28)
arm = arm.filter(ImageFilter.GaussianBlur(3))
wob_bg.paste(arm, (0, 0), arm)

# Circular wobbler shadow
w_shadow = Image.new("RGBA", (800, 800), (0, 0, 0, 0))
ws_draw = ImageDraw.Draw(w_shadow)
ws_draw.ellipse([250, 160, 570, 480], fill=(0, 0, 0, 85))
w_shadow = w_shadow.filter(ImageFilter.GaussianBlur(20))
wob_bg.paste(w_shadow, (0, 0), w_shadow)

# Circular die-cut wobbler
circle_wobbler = Image.new("RGBA", (320, 320), (0, 0, 0, 0))
cw_draw = ImageDraw.Draw(circle_wobbler)
cw_draw.ellipse([8, 8, 312, 312], fill=(255, 255, 255, 255), outline=(212, 175, 55, 255), width=6)
cw_draw.ellipse([18, 18, 302, 302], outline=(230, 200, 100, 180), width=2)

wob_crest = ao_crest.resize((210, 210), Image.Resampling.LANCZOS)
circle_wobbler.paste(wob_crest, (55, 55), wob_crest)

wob_bg.paste(circle_wobbler, (240, 140), circle_wobbler)
wob_bg = add_corner_badge(wob_bg)
wob_bg.convert("RGB").save("public/images/products/square/promo-wobblers.jpg", quality=95)

# -------------------------------------------------------------
# 5. Booklets (promo-booklets.jpg)
# -------------------------------------------------------------
print("Creating 5. promo-booklets.jpg...")
book_source = "C:/Users/shynd/.gemini/antigravity/brain/71058b35-6439-484d-a902-4475dcb44cdc/luxury_hardcover_books_mockup_1795706156121.jpg"
if os.path.exists(book_source):
    book_img = Image.open(book_source).convert("RGBA")
    book_img = square_crop_resize(book_img, 800)
else:
    book_img = Image.open("public/images/products/square/hardcover-books-mockup.jpg").convert("RGBA")

book_crest = ao_crest.resize((145, 145), Image.Resampling.LANCZOS)
book_img.paste(book_crest, (325, 290), book_crest)
book_img = add_corner_badge(book_img)
book_img.convert("RGB").save("public/images/products/square/promo-booklets.jpg", quality=95)

# -------------------------------------------------------------
# 6. Posters (promo-posters.jpg)
# -------------------------------------------------------------
print("Creating 6. promo-posters.jpg...")
poster_source = "public/images/products/square/alfa-omega-mindfulness-posters.jpg"
if os.path.exists(poster_source):
    poster_img = Image.open(poster_source).convert("RGBA")
    poster_img = add_corner_badge(poster_img)
    poster_img.convert("RGB").save("public/images/products/square/promo-posters.jpg", quality=95)

# -------------------------------------------------------------
# 7. Certificates & Diplomas (promo-certificates.jpg)
# -------------------------------------------------------------
print("Creating 7. promo-certificates.jpg...")
dip_source = "D:/Telegram Desktop/EV Polygraphy/Images/Polygraphy/Diploma/gallery_image_MCvsGpgoxR.jpg"
if os.path.exists(dip_source):
    dip_img = Image.open(dip_source).convert("RGBA")
    dip_img = square_crop_resize(dip_img, 800)
else:
    dip_img = Image.open("C:/Users/shynd/.gemini/antigravity/brain/71058b35-6439-484d-a902-4475dcb44cdc/alfa_omega_wellness_print_set_mockup_1795706153285.jpg").convert("RGBA")
    dip_img = square_crop_resize(dip_img, 800)

dip_crest = ao_crest.resize((150, 150), Image.Resampling.LANCZOS)
dip_img.paste(dip_crest, (325, 240), dip_crest)
dip_img = add_corner_badge(dip_img)
dip_img.convert("RGB").save("public/images/products/square/promo-certificates.jpg", quality=95)

# -------------------------------------------------------------
# 8. Tickets (promo-tickets.jpg)
# -------------------------------------------------------------
print("Creating 8. promo-tickets.jpg...")
if os.path.exists(photo_table):
    t_bg = Image.open(photo_table).convert("RGBA")
    t_bg = square_crop_resize(t_bg, 800)
else:
    t_bg = Image.new("RGBA", (800, 800), (235, 230, 220, 255))

ticket = Image.new("RGBA", (640, 280), (0, 0, 0, 0))
tk_draw = ImageDraw.Draw(ticket)
tk_draw.rounded_rectangle([0, 0, 640, 280], radius=16, fill=(255, 255, 255, 255), outline=(218, 165, 32, 230), width=4)

# Perforation line
for py in range(12, 270, 12):
    tk_draw.ellipse([470, py, 474, py + 6], fill=(190, 195, 205, 255))

# Guilloche decorative border
tk_draw.rectangle([14, 14, 456, 266], outline=(230, 210, 160, 180), width=2)

t_crest = ao_crest.resize((140, 140), Image.Resampling.LANCZOS)
ticket.paste(t_crest, (40, 70), t_crest)

# Stub barcode & numbering
tk_draw.rectangle([495, 45, 615, 125], outline=(180, 185, 195, 200), width=1)
for bx in range(505, 605, 5):
    tk_draw.line([(bx, 50), (bx, 120)], fill=(40, 45, 55, 255), width=2 if (bx % 10 == 0) else 1)

# Drop shadow
t_shadow = Image.new("RGBA", (800, 800), (0, 0, 0, 0))
ts_draw = ImageDraw.Draw(t_shadow)
ts_draw.rounded_rectangle([85, 265, 725, 545], radius=20, fill=(0, 0, 0, 80))
t_shadow = t_shadow.filter(ImageFilter.GaussianBlur(16))

t_bg.paste(t_shadow, (0, 0), t_shadow)
t_bg.paste(ticket, (80, 260), ticket)
t_bg = add_corner_badge(t_bg)
t_bg.convert("RGB").save("public/images/products/square/promo-tickets.jpg", quality=95)

# -------------------------------------------------------------
# 9. Scratch Cards (promo-scratch-cards.jpg)
# -------------------------------------------------------------
print("Creating 9. promo-scratch-cards.jpg...")
if os.path.exists(photo_table):
    sc_bg = Image.open(photo_table).convert("RGBA")
    sc_bg = square_crop_resize(sc_bg, 800)
else:
    sc_bg = Image.new("RGBA", (800, 800), (235, 230, 220, 255))

sc_card = Image.new("RGBA", (560, 380), (0, 0, 0, 0))
scc_draw = ImageDraw.Draw(sc_card)
scc_draw.rounded_rectangle([0, 0, 560, 380], radius=18, fill=(255, 255, 255, 255), outline=(218, 165, 32, 240), width=4)

sc_crest = ao_crest.resize((130, 130), Image.Resampling.LANCZOS)
sc_card.paste(sc_crest, (35, 35), sc_crest)

# Silver scratch panel
panel_w, panel_h = 400, 140
panel_x, panel_y = 80, 200
scc_draw.rounded_rectangle([panel_x, panel_y, panel_x + panel_w, panel_y + panel_h], radius=12, fill=(205, 210, 215, 255), outline=(160, 165, 175, 255), width=2)

# Scratch marks revealing gold
for sx in range(panel_x + 40, panel_x + 140, 4):
    scc_draw.line([(sx, panel_y + 30), (sx + 20, panel_y + 110)], fill=(245, 215, 110, 255), width=3)

# Coin
coin_x, coin_y = panel_x + 130, panel_y + 40
scc_draw.ellipse([coin_x, coin_y, coin_x + 80, coin_y + 80], fill=(225, 185, 60, 255), outline=(180, 140, 30, 255), width=3)
scc_draw.ellipse([coin_x + 8, coin_y + 8, coin_x + 72, coin_y + 72], outline=(255, 235, 140, 255), width=2)

# Shadow
sc_shadow = Image.new("RGBA", (800, 800), (0, 0, 0, 0))
scs_draw = ImageDraw.Draw(sc_shadow)
scs_draw.rounded_rectangle([125, 215, 685, 595], radius=24, fill=(0, 0, 0, 85))
sc_shadow = sc_shadow.filter(ImageFilter.GaussianBlur(18))

sc_bg.paste(sc_shadow, (0, 0), sc_shadow)
sc_bg.paste(sc_card, (120, 210), sc_card)
sc_bg = add_corner_badge(sc_bg)
sc_bg.convert("RGB").save("public/images/products/square/promo-scratch-cards.jpg", quality=95)

print("All 9 promo mockups regenerated with rich photographic background!")
