#!/usr/bin/env python3
"""Validate downloaded images and build equipment data entries."""
import os
from PIL import Image

img_dir = "/home/z/my-project/public/equipment-search"
valid = []
invalid = []

# Map filename prefix to display name and category
equipment_map = {
    "patient-monitor": ("Patient Monitor", "Monitoring"),
    "suction-pump": ("Suction Pump", "Suction"),
    "oxygen-concentrator": ("Oxygen Concentrator", "Respiratory"),
    "electrosurgical-unit": ("Electrosurgical Unit", "Surgical"),
    "infusion-pump": ("Infusion Pump", "Infusion"),
    "surgical-light": ("Surgical Light", "Theatre"),
    "hospital-bed": ("Hospital Bed", "Furniture"),
    "laboratory-centrifuge": ("Laboratory Centrifuge", "Laboratory"),
    "autoclave-sterilizer": ("Autoclave Sterilizer", "Sterilization"),
    "pulse-oximeter": ("Pulse Oximeter", "Diagnostic"),
    "nebulizer": ("Nebulizer", "Respiratory"),
    "blood-glucose-meter": ("Blood Glucose Meter", "Diagnostic"),
    "fetal-monitor": ("Fetal Monitor", "Monitoring"),
    "defibrillator": ("Defibrillator", "Cardiac"),
    "diagnostic-set": ("Diagnostic Set (Otoscope/Ophthalmoscope)", "Diagnostic"),
}

# Descriptions for each equipment type
descriptions = {
    "patient-monitor": "Multi-parameter patient monitor for tracking vital signs including heart rate, blood pressure, SpO2, and respiration in critical care settings.",
    "suction-pump": "Portable medical suction pump for clearing airways and surgical sites — essential for emergency and operating theatre use.",
    "oxygen-concentrator": "Oxygen concentrator that delivers medical-grade oxygen to patients with respiratory conditions — reliable for home and clinical use.",
    "electrosurgical-unit": "Electrosurgical unit (diathermy) for cutting and coagulating tissue during surgical procedures with precision and minimal blood loss.",
    "infusion-pump": "Infusion pump for delivering fluids, medications, and nutrients to patients in controlled amounts — critical for IV therapy.",
    "surgical-light": "LED surgical light providing shadow-free, high-intensity illumination for operating theatres and examination rooms.",
    "hospital-bed": "Electric adjustable hospital bed with side rails and positioning controls for patient comfort and caregiver convenience.",
    "laboratory-centrifuge": "Laboratory centrifuge for separating blood components and other fluids — essential for diagnostic and research labs.",
    "autoclave-sterilizer": "Autoclave sterilizer for steam-sterilizing surgical instruments and laboratory equipment to prevent infection.",
    "pulse-oximeter": "Fingertip pulse oximeter for non-invasive measurement of blood oxygen saturation and pulse rate.",
    "nebulizer": "Compressor nebulizer for delivering medication as a mist to patients with asthma and other respiratory conditions.",
    "blood-glucose-meter": "Blood glucose meter (glucometer) for monitoring blood sugar levels — vital for diabetes management.",
    "fetal-monitor": "Fetal monitor with doppler for tracking fetal heart rate and maternal contractions during pregnancy and labor.",
    "defibrillator": "Defibrillator for delivering electric shocks to restore normal heart rhythm during cardiac arrest emergencies.",
    "diagnostic-set": "Diagnostic set with otoscope and ophthalmoscope for ear, nose, throat, and eye examinations in clinical practice.",
}

files = sorted(os.listdir(img_dir))
for filename in files:
    filepath = os.path.join(img_dir, filename)
    try:
        with Image.open(filepath) as img:
            img.verify()
        # Re-open to get dimensions (verify closes the file)
        with Image.open(filepath) as img:
            w, h = img.size
        if w < 100 or h < 100:
            invalid.append((filename, f"too small {w}x{h}"))
            continue
        # Parse name from filename
        # eq-01-patient-monitor.jpg -> patient-monitor
        parts = filename.replace(".jpg", "").replace(".png", "").replace(".webp", "").split("-", 2)
        if len(parts) < 3:
            invalid.append((filename, "can't parse name"))
            continue
        key = parts[2]
        name, category = equipment_map.get(key, (key.replace("-", " ").title(), "General"))
        desc = descriptions.get(key, f"{name} — available for service, repair, and supply.")
        valid.append({
            "filename": filename,
            "name": name,
            "category": category,
            "description": desc,
            "width": w,
            "height": h,
        })
    except Exception as e:
        invalid.append((filename, str(e)))

print(f"Valid: {len(valid)} images")
print(f"Invalid: {len(invalid)} images")
for f, reason in invalid:
    print(f"  ✗ {f}: {reason}")

# Print valid summary grouped by category
from collections import Counter
cats = Counter(v["category"] for v in valid)
print("\nBy category:")
for cat, count in cats.items():
    print(f"  {cat}: {count}")

# Print the list of valid files
print("\nValid files:")
for v in valid:
    print(f"  {v['filename']} -> {v['name']} ({v['category']}) [{v['width']}x{v['height']}]")
