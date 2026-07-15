#!/usr/bin/env python3
"""Extract image URLs from search result JSON files and download them."""
import json
import os
import urllib.request
import ssl

ssl_ctx = ssl.create_default_context()
ssl_ctx.check_hostname = False
ssl_ctx.verify_mode = ssl.CERT_NONE

# Map of search file -> category
search_files = {
    1: ("Patient Monitor", "Monitoring"),
    2: ("Suction Pump", "Suction"),
    3: ("Oxygen Concentrator", "Respiratory"),
    4: ("Electrosurgical Unit", "Surgical"),
    5: ("Infusion Pump", "Infusion"),
    6: ("Surgical Light", "Theatre"),
    7: ("Hospital Bed", "Furniture"),
    8: ("Laboratory Centrifuge", "Laboratory"),
    9: ("Autoclave Sterilizer", "Sterilization"),
    10: ("Pulse Oximeter", "Diagnostic"),
    11: ("Nebulizer", "Respiratory"),
    12: ("Blood Glucose Meter", "Diagnostic"),
    13: ("Fetal Monitor", "Monitoring"),
    14: ("Defibrillator", "Cardiac"),
    15: ("Diagnostic Set", "Diagnostic"),
}

output_dir = "/home/z/my-project/public/equipment-search"
os.makedirs(output_dir, exist_ok=True)

downloaded = []
seen_urls = set()
counter = 0

for num, (name, category) in search_files.items():
    path = f"/home/z/my-project/scripts/search-results/s{num}.json"
    if not os.path.exists(path):
        print(f"  SKIP {path} (not found)")
        continue
    with open(path) as f:
        data = json.load(f)
    if not data.get("success"):
        print(f"  SKIP search{num}: {data.get('error', 'no success')}")
        continue
    results = data.get("results", [])
    print(f"search{num} ({name}): {len(results)} results")
    for r in results:
        url = r.get("original_url")
        if not url or url in seen_urls:
            continue
        seen_urls.add(url)
        # Determine extension
        ext = ".jpg"
        if ".png" in url.lower():
            ext = ".png"
        elif ".webp" in url.lower():
            ext = ".webp"
        counter += 1
        filename = f"eq-{counter:02d}-{name.lower().replace(' ', '-')}{ext}"
        filepath = os.path.join(output_dir, filename)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, context=ssl_ctx, timeout=30) as resp:
                content = resp.read()
            if len(content) < 2000:
                print(f"  SKIP too small ({len(content)} bytes): {url}")
                continue
            with open(filepath, "wb") as f:
                f.write(content)
            downloaded.append({
                "filename": filename,
                "name": name,
                "category": category,
                "src": f"/equipment-search/{filename}",
                "size": len(content),
            })
            print(f"  ✓ {filename} ({len(content)} bytes)")
        except Exception as e:
            print(f"  ✗ FAILED {url}: {e}")

# Save metadata
with open("/home/z/my-project/scripts/search-results/equipment-metadata.json", "w") as f:
    json.dump(downloaded, f, indent=2)

print(f"\n=== Downloaded {len(downloaded)} images ===")
