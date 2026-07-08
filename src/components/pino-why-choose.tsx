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
      "Our team holds recognized biomedical engineering certifications and receives ongoing training on the latest medical equipment technologies and safety standards.",
  },
  {
    icon: Clock,
    title: "Fast Response Times",
    description:
      "We understand that downtime costs lives. Our team prioritizes rapid emergency response to get your critical equipment back online as quickly as possible.",
  },
  {
    icon: PackageCheck,
    title: "Genuine Parts & Testing",
    description:
      "We use only genuine, manufacturer-approved replacement parts and follow rigorous testing protocols to ensure every repaired device meets clinical safety standards.",
  },
  {
    icon: HeartHandshake,
    title: "Ongoing Support",
    description:
      "Beyond the initial repair, we build long-term maintenance partnerships with healthcare facilities, providing scheduled service visits and priority support.",
  },
];

export function PinoWhyChoose() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] py-24 lg:py-32">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#0F7A6E]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#F59E0B]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-block rounded-full bg-[#0F7A6E]/30 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#5eead4]">
            Why Choose Us
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Trusted by Healthcare Facilities Across East Africa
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
                className="reveal group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-[#0F7A6E]/40 hover:bg-white/10"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F7A6E] to-[#0a5d54] text-white shadow-lg shadow-teal-900/50 transition-transform group-hover:scale-110">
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
        <div className="reveal mt-16 grid grid-cols-2 gap-8 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm lg:grid-cols-4">
          {[
            { value: "50+", label: "Facilities Served" },
            { value: "1000+", label: "Devices Repaired" },
            { value: "24/7", label: "Emergency Support" },
            { value: "100%", label: "Genuine Parts" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl font-extrabold text-[#F59E0B] lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
