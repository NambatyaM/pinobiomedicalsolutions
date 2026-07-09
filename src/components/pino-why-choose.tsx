"use client";

import {
  ShieldCheck,
  Clock,
  PackageCheck,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
}

const valueProps: ValueProp[] = [
  {
    icon: ShieldCheck,
    title: "Certified Technicians",
    description:
      "Our small, dedicated team holds recognized biomedical engineering certifications and receives ongoing training on the latest medical equipment technologies and safety standards.",
  },
  {
    icon: Clock,
    title: "Fast Response Times",
    description:
      "Being a focused team means we move quickly. We prioritize rapid emergency response to get your critical equipment back online as fast as possible.",
  },
  {
    icon: PackageCheck,
    title: "Genuine Parts & Testing",
    description:
      "We use only genuine, manufacturer-approved replacement parts and follow rigorous testing protocols to ensure every repaired device meets clinical safety standards.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Ongoing Support",
    description:
      "With 5 years of experience and 100+ parts serviced, we build long-term maintenance partnerships with healthcare facilities, providing scheduled service visits and priority support.",
  },
];

export function PinoWhyChoose() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] py-24 lg:py-32">
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#0d9488]/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#F59E0B]/12 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0d9488]/25 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#5eead4] ring-1 ring-inset ring-[#5eead4]/20">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5eead4]" />
            Why Choose Us
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            A Small Team With a Big Commitment to Quality
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            Healthcare providers choose PINO Biomedical Solutions because we
            deliver more than just repairs. We deliver peace of mind, knowing
            that critical medical equipment is in the hands of certified
            professionals who treat every device as if patient lives depend on
            it, because they do.
          </p>
        </div>

        {/* Value props */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <div
                key={prop.title}
                className="reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-500 hover:border-[#0d9488]/40 hover:bg-white/[0.08]"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#0d9488]/0 to-[#0d9488]/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:from-[#0d9488]/15 group-hover:to-transparent" />

                <div className="relative">
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F7A6E] to-[#0d9488] text-white shadow-lg shadow-teal-900/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {prop.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {prop.description}
                  </p>
                </div>

                {/* Number indicator */}
                <div className="absolute right-5 top-5 font-heading text-5xl font-extrabold text-white/5 transition-colors group-hover:text-white/10">
                  0{idx + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats bar */}
        <div className="reveal mt-12 grid grid-cols-2 gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-white/[0.06] to-white/[0.02] p-8 backdrop-blur-sm lg:grid-cols-4">
          {[
            { value: "5+", label: "Years of Experience" },
            { value: "100+", label: "Equipment Parts Serviced" },
            { value: "50+", label: "Healthcare Facilities" },
            { value: "100%", label: "Genuine Parts Used" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl font-extrabold text-[#F59E0B] lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
