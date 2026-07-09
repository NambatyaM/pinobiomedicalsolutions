#!/usr/bin/env python3
"""Run z-ai image-search for multiple queries and save clean JSON output."""
import subprocess
import json
import os
import sys

queries = [
    (1, "patient monitor medical equipment hospital"),
    (2, "suction pump medical portable unit"),
    (3, "oxygen concentrator medical device"),
    (4, "electrosurgical unit diathermy machine"),
    (5, "infusion pump IV medical hospital"),
    (6, "surgical light operating theatre lamp"),
    (7, "hospital bed electric adjustable patient"),
    (8, "centrifuge laboratory medical equipment"),
    (9, "autoclave sterilizer medical laboratory"),
    (10, "pulse oximeter fingertip medical device"),
    (11, "nebulizer compressor medical breathing"),
    (12, "blood glucose meter glucometer testing"),
    (13, "fetal monitor doppler pregnancy medical"),
    (14, "defibrillator medical emergency hospital"),
    (15, "otoscope ophthalmoscope diagnostic set"),
]

output_dir = "/home/z/my-project/scripts/search-results"
os.makedirs(output_dir, exist_ok=True)

# Only run for files that don't have valid JSON yet
for num, query in queries:
    out_path = os.path.join(output_dir, f"s{num}.json")
    print(f"[{num}/15] Searching: {query}")
    result = subprocess.run(
        ["z-ai", "image-search", "-q", query, "--count", "4", "--gl", "us", "--no-rank"],
        capture_output=True, text=True, timeout=180
    )
    output = result.stdout + result.stderr
    # Find the JSON object in the output
    json_start = output.find("{")
    if json_start == -1:
        print(f"  ✗ No JSON found in output")
        continue
    json_text = output[json_start:]
    try:
        data = json.loads(json_text)
        with open(out_path, "w") as f:
            json.dump(data, f, indent=2)
        count = len(data.get("results", []))
        print(f"  ✓ Saved {count} results to {out_path}")
    except json.JSONDecodeError as e:
        print(f"  ✗ JSON parse error: {e}")
        # Save raw for debugging
        with open(out_path + ".raw", "w") as f:
            f.write(output)

print("\nDone!")
