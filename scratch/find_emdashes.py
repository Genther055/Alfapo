import re

files = [
    "src/app/page.tsx",
    "src/app/catalog/page.tsx",
    "src/app/products/page.tsx",
    "src/data/catalog.ts",
    "src/components/PromCarousel.tsx",
    "src/components/DualVideoSection.tsx",
    "src/components/Header.tsx",
    "src/components/Footer.tsx",
    "src/app/shop/page.tsx",
    "src/app/about/page.tsx",
    "src/app/capabilities/page.tsx",
    "src/app/b2b/page.tsx"
]

for fpath in files:
    try:
        with open(fpath, "r", encoding="utf-8") as f:
            lines = f.readlines()
        count = 0
        for idx, line in enumerate(lines):
            # ignore comments
            clean_l = line.strip()
            if clean_l.startswith("//") or clean_l.startswith("/*") or clean_l.startswith("*"):
                continue
            if "—" in line:
                count += 1
                if count <= 5:
                    print(f"{fpath}:{idx+1}: {clean_l[:90]}")
        print(f"Total em-dashes in {fpath}: {count}")
    except Exception as e:
        print(f"Error {fpath}: {e}")
