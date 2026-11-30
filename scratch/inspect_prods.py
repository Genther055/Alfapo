with open("src/app/products/page.tsx", encoding="utf-8") as f:
    text = f.read()

import re
cats = re.findall(r'id:\s*"([^"]+)",\s*title:\s*"([^"]+)"', text)
print("Categories:", cats)

prods = re.findall(r'name:\s*"([^"]+)"', text)
print(f"Total products in products/page.tsx: {len(prods)}")
for p in prods:
    print(" -", p)
