with open("src/app/products/page.tsx", encoding="utf-8") as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if "title:" in l and i > 0 and "id:" in lines[i-1]:
        print(f"Line {i+1}: {lines[i-1].strip()} | {l.strip()}")
