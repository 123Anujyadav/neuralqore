import os
import hashlib

def file_hash(filepath):
    hasher = hashlib.md5()
    with open(filepath, 'rb') as f:
        hasher.update(f.read())
    return hasher.hexdigest()

files_to_check = {}
for root, dirs, files in os.walk('public'):
    for f in files:
        if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
            path = os.path.join(root, f)
            h = file_hash(path)
            size = os.path.getsize(path)
            files_to_check[path] = {'hash': h, 'size': size}

# Group by hash
hashes = {}
for path, info in files_to_check.items():
    h = info['hash']
    if h not in hashes:
        hashes[h] = []
    hashes[h].append(path)

print("=== ALL IDENTICAL / DUPLICATE IMAGE FILES IN PUBLIC ===")
for h, paths in hashes.items():
    if len(paths) > 1:
        print(f"Hash {h[:8]} ({files_to_check[paths[0]]['size']} bytes) used in:")
        for p in paths:
            print(f"  - {p}")
