"use client";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery-1.png",
    alt: "Close-up of hands using a screwdriver and multimeter to service medical equipment circuitry",
    caption: "Precision circuitry servicing with diagnostic multimeter",
  },
  {
    src: "/images/gallery-2.png",
    alt: "African biomedical engineer installing a new patient monitor in a modern hospital ward",
    caption: "Patient monitor installation in hospital ward",
  },
  {
    src: "/images/gallery-3.png",
    alt: "Technician training hospital nursing staff on how to use a new medical device",
    caption: "Hands-on training for hospital nursing staff",
  },
  {
    src: "/images/gallery-4.png",
    alt: "Well-organized biomedical equipment workshop with tools, spare parts, and diagnostic devices",
    caption: "Organized workshop with tools and spare parts",
  },
  {
    src: "/images/gallery-5.png",
    alt: "Technician performing routine maintenance on an air conditioning unit in a hospital equipment room",
    caption: "AC maintenance in hospital equipment room",
  },
  {
    src: "/images/gallery-6.png",
    alt: "Biomedical technician calibrating an ultrasound machine in a hospital radiology department",
    caption: "Ultrasound machine calibration in radiology",
  },
];

export function PinoGallery() {
  return (
    <section id="gallery" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-block rounded-full bg-[#0F7A6E]/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0F7A6E]">
            Our Work
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
            Biomedical Service in Action
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            A glimpse into the daily work of our biomedical technicians. From
            precision circuitry repairs and new equipment installations to staff
            training and facility maintenance, every project reflects our
            commitment to keeping healthcare equipment safe, reliable, and
            ready for patient care.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, idx) => (
            <figure
              key={item.src}
              className="reveal group relative overflow-hidden rounded-2xl shadow-lg shadow-slate-200/60"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              {/* Caption overlay */}
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex items-center gap-2">
                  <span className="h-1 w-8 rounded-full bg-[#F59E0B]" />
                  <p className="text-sm font-semibold text-white">{item.caption}</p>
                </div>
              </figcaption>
              {/* Always-visible caption bar on mobile */}
              <figcaption className="absolute bottom-0 left-0 right-0 bg-white/95 px-4 py-2 backdrop-blur-sm sm:hidden">
                <p className="text-xs font-medium text-slate-700">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
