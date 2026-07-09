"use client";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: string;
  span?: string;
}

const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery-1.png",
    alt: "Close-up of hands using a screwdriver and multimeter to service medical equipment circuitry",
    caption: "Precision circuitry servicing with diagnostic multimeter",
    category: "Repair",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: "/images/gallery-2.png",
    alt: "African biomedical engineer installing a new patient monitor in a modern hospital ward",
    caption: "Patient monitor installation in hospital ward",
    category: "Installation",
  },
  {
    src: "/images/gallery-3.png",
    alt: "Technician training hospital nursing staff on how to use a new medical device",
    caption: "Hands-on training for hospital nursing staff",
    category: "Training",
  },
  {
    src: "/images/gallery-4.png",
    alt: "Well-organized biomedical equipment workshop with tools, spare parts, and diagnostic devices",
    caption: "Organized workshop with tools and spare parts",
    category: "Workshop",
    span: "lg:col-span-2",
  },
  {
    src: "/images/gallery-5.png",
    alt: "Technician performing routine maintenance on an air conditioning unit in a hospital equipment room",
    caption: "AC maintenance in hospital equipment room",
    category: "Maintenance",
  },
  {
    src: "/images/gallery-6.png",
    alt: "Biomedical technician calibrating an ultrasound machine in a hospital radiology department",
    caption: "Ultrasound machine calibration in radiology",
    category: "Calibration",
  },
];

const categoryColors: Record<string, string> = {
  Repair: "bg-[#0F7A6E] text-white",
  Installation: "bg-[#F59E0B] text-white",
  Training: "bg-[#0F172A] text-white",
  Workshop: "bg-[#0d9488] text-white",
  Maintenance: "bg-amber-600 text-white",
  Calibration: "bg-slate-700 text-white",
};

export function PinoGallery() {
  return (
    <section id="gallery" className="relative overflow-hidden bg-white py-24 lg:py-32">
      {/* Decorative */}
      <div className="pointer-events-none absolute left-0 bottom-0 h-96 w-96 rounded-full bg-[#F59E0B]/5 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-[#0F7A6E]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F7A6E]/10 to-[#0d9488]/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0F7A6E] ring-1 ring-inset ring-[#0F7A6E]/15">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F7A6E]" />
            Our Work
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            Biomedical Service in Action
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            A glimpse into the daily work of our small, dedicated team. From
            precision circuitry repairs and new equipment installations to staff
            training and facility maintenance, every project reflects our
            commitment to keeping healthcare equipment safe, reliable, and ready
            for patient care.
          </p>
        </div>

        {/* Bento gallery grid */}
        <div className="mt-16 grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item, idx) => (
            <figure
              key={item.src}
              className={`reveal group relative overflow-hidden rounded-2xl shadow-lg shadow-slate-200/60 ring-1 ring-slate-200/50 ${item.span || ""}`}
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-95" />

              {/* Category badge */}
              <div className="absolute left-3 top-3 z-10">
                <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-lg ${categoryColors[item.category] || "bg-[#0F7A6E] text-white"}`}>
                  {item.category}
                </span>
              </div>

              {/* Caption overlay (desktop) */}
              <figcaption className="absolute inset-x-0 bottom-0 z-10 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="flex items-center gap-2">
                  <span className="h-1 w-6 rounded-full bg-[#F59E0B]" />
                  <p className="text-sm font-semibold text-white">{item.caption}</p>
                </div>
              </figcaption>

              {/* Always-visible caption bar (mobile) */}
              <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0F172A]/90 to-transparent p-3 sm:hidden">
                <p className="text-xs font-medium text-white">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
