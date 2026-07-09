export interface Equipment {
  src: string;
  alt: string;
  name: string;
  category: string;
  description: string;
}

/**
 * Equipment available at PINO Biomedical Solutions.
 * Source: real photos provided by the client.
 */
export const equipment: Equipment[] = [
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
];

/** Distinct equipment categories (used for filter chips on the gallery page). */
export const equipmentCategories: string[] = [
  "All",
  ...Array.from(new Set(equipment.map((e) => e.category))).sort(),
];
