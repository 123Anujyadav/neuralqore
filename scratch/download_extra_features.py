import urllib.request

images_to_download = {
    "public/images/feature-07-security.jpg": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=85",
    "public/images/feature-08-lifecycle.jpg": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=85"
}

headers = {'User-Agent': 'Mozilla/5.0'}

for local_path, url in images_to_download.items():
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            with open(local_path, 'wb') as f:
                f.write(data)
            print(f"Downloaded {local_path} ({len(data)} bytes)")
    except Exception as e:
        print(f"Failed to download {local_path}: {e}")
