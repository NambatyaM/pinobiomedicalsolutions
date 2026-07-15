export interface Equipment {
  src: string;
  alt: string;
  name: string;
  category: string;
  description: string;
}

/**
 * Equipment available at PINO Biomedical Solutions.
 * Combines real client-provided photos (first 10) with web-sourced
 * reference images of equipment we service and supply.
 */
export const equipment: Equipment[] = [
  // === Client-provided equipment photos (real inventory) ===
  {
    src: "/equipment/equipment-01-bp-monitor.jpeg",
    alt: "Rechargeable wrist-mounted blood pressure monitor displaying readings",
    name: "Wrist Blood Pressure Monitor",
    category: "Diagnostic",
    description:
      "Rechargeable wrist-mounted BP machine for measuring systolic, diastolic blood pressure and pulse rate — portable and easy to use in any clinical setting.",
  },
  {
    src: "/equipment/equipment-02-ward-screen.jpeg",
    alt: "Mobile ward screen with metal frame and blue fabric panels on casters",
    name: "Mobile Ward Screen",
    category: "Hospital Furniture",
    description:
      "Mobile ward screen with a sturdy metal frame and blue fabric panels on casters, used to create temporary private patient areas and support infection control.",
  },
  {
    src: "/equipment/equipment-03-suture-set.jpeg",
    alt: "Sterile suture set tray with surgical forceps, scissors and bowl",
    name: "Surgical Suture Set",
    category: "Surgical Instruments",
    description:
      "Sterile suture set tray containing surgical forceps, scissors, and a bowl — used for closing wounds and performing minor surgical procedures.",
  },
  {
    src: "/equipment/equipment-04-gyno-chair.jpeg",
    alt: "Gynecological examination chair for pelvic exams and childbirth",
    name: "Gynecological Examination Chair",
    category: "Examination",
    description:
      "Gynecological examination chair (obstetric/gynecology table) used for pelvic exams, gynecological procedures, and labor/delivery, with adjustable positioning.",
  },
  {
    src: "/equipment/equipment-05-dental-chair.jpeg",
    alt: "Dental chair unit with integrated tools, monitor and air compressor",
    name: "Dental Chair Unit",
    category: "Dental",
    description:
      "Complete dental chair unit equipped with integrated tools, a monitor, and an air compressor — for dental examinations, cleanings, and procedures.",
  },
  {
    src: "/equipment/equipment-06-microscope.jpeg",
    alt: "Olympus CX43 light microscope for laboratory diagnostics",
    name: "Olympus CX43 Microscope",
    category: "Laboratory",
    description:
      "Olympus CX43 light microscope used to magnify and visualize microscopic specimens — cells, tissues, and microorganisms — for diagnostics and research.",
  },
  {
    src: "/equipment/equipment-07-portable-ultrasound.jpeg",
    alt: "Mindray portable ultrasound machine for diagnostic imaging",
    name: "Mindray Portable Ultrasound",
    category: "Imaging",
    description:
      "Mindray portable ultrasound machine that generates real-time, non-invasive diagnostic images of internal body structures — ideal for mobile and field use.",
  },
  {
    src: "/equipment/equipment-08-ecg-machine.jpeg",
    alt: "Electrocardiogram (ECG/EKG) machine for recording heart electrical activity",
    name: "ECG / EKG Machine",
    category: "Cardiac",
    description:
      "Electrocardiogram (ECG/EKG) machine that records the heart's electrical activity via attached electrodes to diagnose cardiac conditions like arrhythmias.",
  },
  {
    src: "/equipment/equipment-09-ultrasound-machine.jpeg",
    alt: "Mindray ultrasound machine for real-time diagnostic imaging",
    name: "Mindray Ultrasound Machine",
    category: "Imaging",
    description:
      "Mindray ultrasound machine — a mobile diagnostic device producing real-time images of internal organs, tissues, and blood flow using high-frequency sound waves.",
  },
  {
    src: "/equipment/equipment-10-ecg-leads.jpeg",
    alt: "Disposable ECG lead wires for connecting electrodes to an ECG machine",
    name: "ECG Lead Wires",
    category: "Accessories",
    description:
      "Disposable ECG (electrocardiogram) lead wires used to connect electrodes to an ECG machine for recording the electrical activity of a patient's heart.",
  },

  // === Web-sourced reference images of equipment we service & supply ===
  {
    src: "/equipment-search/eq-01-patient-monitor.jpg",
    alt: "Multi-parameter patient monitor displaying vital signs",
    name: "Multi-Parameter Patient Monitor",
    category: "Monitoring",
    description:
      "Multi-parameter patient monitor for tracking vital signs including heart rate, blood pressure, SpO2, and respiration in critical care settings.",
  },
  {
    src: "/equipment-search/eq-03-patient-monitor.jpg",
    alt: "Compact bedside patient monitor with screen",
    name: "Bedside Patient Monitor",
    category: "Monitoring",
    description:
      "Compact bedside patient monitor for continuous vital signs tracking in wards, ICU, and emergency departments.",
  },
  {
    src: "/equipment-search/eq-05-suction-pump.jpg",
    alt: "Portable medical suction pump unit",
    name: "Portable Suction Pump",
    category: "Suction",
    description:
      "Portable medical suction pump for clearing airways and surgical sites — essential for emergency and operating theatre use.",
  },
  {
    src: "/equipment-search/eq-06-suction-pump.jpg",
    alt: "Electric suction unit for clinical use",
    name: "Electric Suction Unit",
    category: "Suction",
    description:
      "Electric suction unit for effective airway management and fluid removal during medical procedures and emergencies.",
  },
  {
    src: "/equipment-search/eq-09-oxygen-concentrator.jpg",
    alt: "Oxygen concentrator device for respiratory therapy",
    name: "Oxygen Concentrator",
    category: "Respiratory",
    description:
      "Oxygen concentrator that delivers medical-grade oxygen to patients with respiratory conditions — reliable for home and clinical use.",
  },
  {
    src: "/equipment-search/eq-12-oxygen-concentrator.jpg",
    alt: "Portable oxygen concentrator unit",
    name: "Portable Oxygen Concentrator",
    category: "Respiratory",
    description:
      "Portable oxygen concentrator for delivering supplemental oxygen to patients on the go — lightweight and energy efficient.",
  },
  {
    src: "/equipment-search/eq-13-electrosurgical-unit.jpg",
    alt: "Electrosurgical unit (diathermy machine) for surgery",
    name: "Electrosurgical Unit",
    category: "Surgical",
    description:
      "Electrosurgical unit (diathermy) for cutting and coagulating tissue during surgical procedures with precision and minimal blood loss.",
  },
  {
    src: "/equipment-search/eq-15-electrosurgical-unit.jpg",
    alt: "Compact electrosurgical generator",
    name: "Electrosurgical Generator",
    category: "Surgical",
    description:
      "Compact electrosurgical generator for operating theatres — provides precise cutting and coagulation modes for surgical teams.",
  },
  {
    src: "/equipment-search/eq-17-infusion-pump.png",
    alt: "Infusion pump for IV fluid delivery",
    name: "Infusion Pump",
    category: "Infusion",
    description:
      "Infusion pump for delivering fluids, medications, and nutrients to patients in controlled amounts — critical for IV therapy.",
  },
  {
    src: "/equipment-search/eq-19-infusion-pump.jpg",
    alt: "Syringe infusion pump for precise medication delivery",
    name: "Syringe Infusion Pump",
    category: "Infusion",
    description:
      "Syringe infusion pump for precise, controlled delivery of medications — ideal for anesthesia, pediatrics, and critical care.",
  },
  {
    src: "/equipment-search/eq-21-surgical-light.png",
    alt: "LED surgical light for operating theatre",
    name: "LED Surgical Light",
    category: "Theatre",
    description:
      "LED surgical light providing shadow-free, high-intensity illumination for operating theatres and examination rooms.",
  },
  {
    src: "/equipment-search/eq-23-surgical-light.jpg",
    alt: "Double dome surgical theatre light",
    name: "Double Dome Surgical Light",
    category: "Theatre",
    description:
      "Double dome surgical light for maximum illumination coverage in operating theatres — adjustable intensity and color temperature.",
  },
  {
    src: "/equipment-search/eq-25-hospital-bed.jpg",
    alt: "Electric adjustable hospital bed",
    name: "Electric Hospital Bed",
    category: "Furniture",
    description:
      "Electric adjustable hospital bed with side rails and positioning controls for patient comfort and caregiver convenience.",
  },
  {
    src: "/equipment-search/eq-27-hospital-bed.jpg",
    alt: "Manual adjustable hospital bed",
    name: "Manual Hospital Bed",
    category: "Furniture",
    description:
      "Manual adjustable hospital bed with crank controls for head and foot positioning — durable and cost-effective for general wards.",
  },
  {
    src: "/equipment-search/eq-29-laboratory-centrifuge.jpg",
    alt: "Laboratory centrifuge for blood separation",
    name: "Laboratory Centrifuge",
    category: "Laboratory",
    description:
      "Laboratory centrifuge for separating blood components and other fluids — essential for diagnostic and research labs.",
  },
  {
    src: "/equipment-search/eq-31-laboratory-centrifuge.jpg",
    alt: "Benchtop centrifuge unit",
    name: "Benchtop Centrifuge",
    category: "Laboratory",
    description:
      "Compact benchtop centrifuge for small-volume sample processing in clinics and laboratories — quiet and reliable operation.",
  },
  {
    src: "/equipment-search/eq-33-autoclave-sterilizer.jpg",
    alt: "Autoclave sterilizer for medical instruments",
    name: "Autoclave Sterilizer",
    category: "Sterilization",
    description:
      "Autoclave sterilizer for steam-sterilizing surgical instruments and laboratory equipment to prevent infection.",
  },
  {
    src: "/equipment-search/eq-35-autoclave-sterilizer.jpg",
    alt: "Tabletop autoclave sterilizer",
    name: "Tabletop Autoclave",
    category: "Sterilization",
    description:
      "Tabletop autoclave for smaller clinics and dental practices — efficient steam sterilization of instruments and supplies.",
  },
  {
    src: "/equipment-search/eq-37-pulse-oximeter.jpg",
    alt: "Fingertip pulse oximeter device",
    name: "Fingertip Pulse Oximeter",
    category: "Diagnostic",
    description:
      "Fingertip pulse oximeter for non-invasive measurement of blood oxygen saturation and pulse rate.",
  },
  {
    src: "/equipment-search/eq-39-pulse-oximeter.jpg",
    alt: "Handheld pulse oximeter with display",
    name: "Handheld Pulse Oximeter",
    category: "Diagnostic",
    description:
      "Handheld pulse oximeter with bright display for quick and accurate SpO2 and pulse rate readings in any clinical setting.",
  },
  {
    src: "/equipment-search/eq-41-nebulizer.jpg",
    alt: "Compressor nebulizer for respiratory treatment",
    name: "Compressor Nebulizer",
    category: "Respiratory",
    description:
      "Compressor nebulizer for delivering medication as a mist to patients with asthma and other respiratory conditions.",
  },
  {
    src: "/equipment-search/eq-44-nebulizer.jpg",
    alt: "Portable mesh nebulizer",
    name: "Portable Mesh Nebulizer",
    category: "Respiratory",
    description:
      "Portable mesh nebulizer for quiet, efficient medication delivery — ideal for pediatric and travel use.",
  },
  {
    src: "/equipment-search/eq-45-blood-glucose-meter.jpg",
    alt: "Blood glucose meter (glucometer) for diabetes testing",
    name: "Blood Glucose Meter",
    category: "Diagnostic",
    description:
      "Blood glucose meter (glucometer) for monitoring blood sugar levels — vital for diabetes management.",
  },
  {
    src: "/equipment-search/eq-47-blood-glucose-meter.jpg",
    alt: "Digital blood glucose monitor with test strips",
    name: "Digital Glucose Monitor",
    category: "Diagnostic",
    description:
      "Digital blood glucose monitor with test strips for accurate and easy blood sugar tracking at home or in clinic.",
  },
  {
    src: "/equipment-search/eq-49-fetal-monitor.jpg",
    alt: "Fetal monitor with doppler for pregnancy",
    name: "Fetal Monitor",
    category: "Monitoring",
    description:
      "Fetal monitor with doppler for tracking fetal heart rate and maternal contractions during pregnancy and labor.",
  },
  {
    src: "/equipment-search/eq-51-fetal-monitor.jpg",
    alt: "Compact fetal doppler monitor",
    name: "Fetal Doppler Monitor",
    category: "Monitoring",
    description:
      "Compact fetal doppler monitor for listening to and recording the fetal heartbeat during prenatal checkups.",
  },
  {
    src: "/equipment-search/eq-53-defibrillator.jpg",
    alt: "Defibrillator for cardiac emergency",
    name: "Defibrillator",
    category: "Cardiac",
    description:
      "Defibrillator for delivering electric shocks to restore normal heart rhythm during cardiac arrest emergencies.",
  },
  {
    src: "/equipment-search/eq-56-defibrillator.jpg",
    alt: "Portable AED defibrillator unit",
    name: "Portable AED Unit",
    category: "Cardiac",
    description:
      "Portable Automated External Defibrillator (AED) for use in cardiac emergencies — voice-guided operation for any responder.",
  },
  {
    src: "/equipment-search/eq-57-diagnostic-set.png",
    alt: "Diagnostic set with otoscope and ophthalmoscope",
    name: "Diagnostic Set (Otoscope & Ophthalmoscope)",
    category: "Diagnostic",
    description:
      "Diagnostic set with otoscope and ophthalmoscope for ear, nose, throat, and eye examinations in clinical practice.",
  },
  {
    src: "/equipment-search/eq-59-diagnostic-set.jpg",
    alt: "Pocket diagnostic set for examinations",
    name: "Pocket Diagnostic Set",
    category: "Diagnostic",
    description:
      "Pocket-sized diagnostic set with otoscope and ophthalmoscope heads — portable for home visits and ward rounds.",
  },
];

/** Distinct equipment categories (used for filter chips on the gallery page). */
export const equipmentCategories: string[] = [
  "All",
  ...Array.from(new Set(equipment.map((e) => e.category))).sort(),
];
