"use client";

interface TeamPhoto {
  src: string;
  alt: string;
  caption: string;
  span?: string;
}

const teamPhotos: TeamPhoto[] = [
  {
    src: "/team/team-04.jpg",
    alt: "Biomedical technician in a yellow shirt operating a portable ultrasound machine",
    caption: "Configuring a portable ultrasound unit",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/team/team-06.jpg",
    alt: "Technician in a blue jacket servicing a Baby CPAP medical device",
    caption: "Servicing a neonatal CPAP device",
  },
  {
    src: "/team/team-08.jpg",
    alt: "Technician in gloves and mask working on medical equipment with tools",
    caption: "Hands-on equipment repair",
  },
  {
    src: "/team/team-05.jpg",
    alt: "Technician in PPE working at a laboratory counter",
    caption: "Lab equipment maintenance",
    span: "sm:col-span-2",
  },
  {
    src: "/team/team-01.jpg",
    alt: "Hand holding a brass gas regulator while servicing equipment",
    caption: "Gas regulator servicing",
  },
  {
    src: "/team/team-07.jpg",
    alt: "Technician on a ladder performing maintenance on a wall-mounted unit",
    caption: "On-site facility maintenance",
  },
  {
    src: "/team/team-09.jpg",
    alt: "Technician repairing disassembled equipment on a worktable",
    caption: "Bench repair of diagnostic unit",
  },
];

export function PinoTeam() {
  return (
    <section id="team" className="relative overflow-hidden bg-[#F8FAFC] py-24 lg:py-32">
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-[#0F7A6E]/6 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-[#F59E0B]/6 blur-[100px]" />
      <div className="pointer-events-none absolute inset-0 grid-pattern-dark opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F7A6E]/10 to-[#0d9488]/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0F7A6E] ring-1 ring-inset ring-[#0F7A6E]/15">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F7A6E]" />
            Our Team at Work
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            The People Behind the Service
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Our small, dedicated team of biomedical technicians at work —
            repairing, installing, and maintaining the medical equipment that
            healthcare facilities across Uganda and East Africa rely on every
            day. Every photo below is real work done by our team.
          </p>
        </div>

        {/* Bento grid of team photos */}
        <div className="mt-16 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-3">
          {teamPhotos.map((photo, idx) => (
            <figure
              key={photo.src}
              className={`reveal group relative overflow-hidden rounded-2xl shadow-lg shadow-slate-200/60 ring-1 ring-slate-200/50 ${photo.span || ""}`}
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95" />
              {/* Caption */}
              <figcaption className="absolute inset-x-0 bottom-0 z-10 p-4">
                <div className="flex items-center gap-2">
                  <span className="h-1 w-6 rounded-full bg-[#F59E0B]" />
                  <p className="text-sm font-semibold text-white">{photo.caption}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
