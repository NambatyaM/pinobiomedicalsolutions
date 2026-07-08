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
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#0F7A6E]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#F59E0B]/10 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0F7A6E]/30 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#5eead4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5eead4]" />
            Why Choose Us
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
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

        {/* Value props strip */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <div
                key={prop.title}
                className="reveal group relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-[#0F7A6E]/40 hover:bg-white/10"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0F7A6E]/0 to-[#0F7A6E]/0 opacity-0 transition-opacity group-hover:opacity-100 group-hover:from-[#0F7A6E]/10 group-hover:to-transparent" />

                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F7A6E] to-[#0a5d54] text-white shadow-lg shadow-teal-900/50 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {prop.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {prop.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats bar */}
        <div className="reveal mt-16 grid grid-cols-2 gap-8 rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 to-white/[0.02] p-8 backdrop-blur-sm lg:grid-cols-4">
          {[
            { value: "5+", label: "Years of Experience" },
            { value: "100+", label: "Equipment Parts Serviced" },
            { value: "50+", label: "Healthcare Facilities" },
            { value: "100%", label: "Genuine Parts Used" },
          ].map((stat, idx) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl font-extrabold text-[#F59E0B] lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
