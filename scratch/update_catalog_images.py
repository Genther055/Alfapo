import re

with open("src/data/catalog.ts", "r", encoding="utf-8") as f:
    lines = f.readlines()

new_lines = []
in_promo = False

item_images = {
    "business-cards": "/images/products/square/promo-business-cards.jpg",
    "flyers": "/images/products/square/promo-flyers.jpg",
    "hangers-promo": "/images/products/square/promo-hangers.jpg",
    "wobblers-shelf": "/images/products/square/promo-wobblers.jpg",
    "booklets": "/images/products/square/promo-booklets.jpg",
    "posters": "/images/products/square/promo-posters.jpg",
    "diplomas-certificates": "/images/products/square/promo-certificates.jpg",
    "tickets": "/images/products/square/promo-tickets.jpg",
    "scratch-cards": "/images/products/square/promo-scratch-cards.jpg",
}

current_item_id = None
replacements_done = 0

for line in lines:
    if 'id: "promo"' in line:
        in_promo = True
    elif in_promo and 'id: "corporate"' in line:
        in_promo = False

    if in_promo:
        # Check item id
        m_id = re.search(r'id:\s*"([^"]+)"', line)
        if m_id:
            current_item_id = m_id.group(1)

        # Check image line
        if current_item_id in item_images and re.search(r'image:\s*"[^"]+"', line):
            new_img = item_images[current_item_id]
            line = re.sub(r'image:\s*"[^"]+"', f'image: "{new_img}"', line)
            replacements_done += 1
            current_item_id = None  # consumed

    new_lines.append(line)

with open("src/data/catalog.ts", "w", encoding="utf-8") as f:
    f.writelines(new_lines)

print(f"Successfully replaced {replacements_done} images in promo cluster!")
