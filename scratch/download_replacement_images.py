import urllib.request
import os

images_to_download = {
    "public/images/feature-01-ai.jpg": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=85",
    "public/images/feature-02-architecture.jpg": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85",
    "public/images/feature-03-business.jpg": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    "public/images/feature-04-mobile.jpg": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=85",
    "public/images/feature-05-cloud.jpg": "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1000&q=85",
    "public/images/feature-06-data.jpg": "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=85",
    "public/images/why-02-end-to-end.jpg": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=85",
    "public/images/why-03-custom.jpg": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    "public/images/why-04-modern-tech.jpg": "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1000&q=85"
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

print("\nAll downloads finished successfully.")
