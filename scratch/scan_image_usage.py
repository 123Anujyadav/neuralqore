import os
import re

components_dir = 'src/components'
images_used = {}

for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith(('.tsx', '.ts', '.jsx', '.js')):
            path = os.path.join(root, f)
            with open(path, 'r', encoding='utf-8') as file:
                content = file.read()
                # Find all image paths
                matches = re.findall(r'[\'"](/images/[^\'"]+|\/[a-zA-Z0-9_\-]+\.(?:jpg|png|webp|svg)|https://images\.unsplash\.com/[^\'"]+)[\'"]', content)
                for m in matches:
                    if m.endswith(('.jpg', '.png', '.jpeg', '.webp')):
                        if m not in images_used:
                            images_used[m] = []
                        images_used[m].append(path)

print("=== IMAGE USAGE BY COMPONENT ===")
for img, files in sorted(images_used.items()):
    print(f"\nImage: {img} (Used in {len(files)} places):")
    for f in set(files):
        print(f"  -> {f}")
