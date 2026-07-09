"use client";

import {
  Wrench,
  ShoppingBag,
  Headphones,
  Lightbulb,
  Wind,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon, buildWhatsAppLink, PINO_WHATSAPP_NUMBER } from "@/components/whatsapp";

const customQuoteUrl = buildWhatsAppLink(
  PINO_WHATSAPP_NUMBER,
  "Hello PINO Biomedical Solutions, I'd like to discuss a custom biomedical equipment solution for my facility."
);

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  accent: "teal" | "amber" | "navy";
}

const services: Service[] = [
  {
    icon: Wrench,
    title: "Comprehensive Equipment Services",
    description:
      "Expert repair, troubleshooting, and preventive maintenance for all types of biomedical and medical equipment to keep your facility running smoothly and safely.",
    features: ["Repair & Troubleshooting", "Preventive Maintenance", "Calibration & Testing"],
    accent: "teal",
  },
  {
    icon: ShoppingBag,
    title: "Device Sales, Installation & Training",
    description:
      "Supply of genuine biomedical devices, professional installation, and comprehensive user training for your medical staff.",
    features: ["Quality Equipment Sales", "Professional Installation", "Staff User Training"],
    accent: "amber",
  },
  {
    icon: Headphones,
    title: "Advanced Technical Support",
    description:
      "Dedicated technical support for complex equipment issues, system diagnostics, firmware updates, and ongoing performance optimization.",
    features: ["Remote Diagnostics", "System Optimization", "Firmware Updates"],
    accent: "navy",
  },
  {
    icon: Lightbulb,
    title: "Professional Biomedical Advisory",
    description:
      "Strategic advisory on equipment procurement planning, lifecycle management, compliance, and technology upgrade roadmaps.",
    features: ["Procurement Planning", "Compliance Guidance", "Technology Roadmaps"],
    accent: "teal",
  },
  {
    icon: Wind,
    title: "AC Maintenance & Refrigeration",
    description:
      "Specialized maintenance for air conditioning systems and refrigeration units critical to hospital operations and equipment rooms.",
    features: ["AC Servicing", "Refrigeration Repair", "Climate Control"],
    accent: "amber",
  },
];

const accentStyles = {
  teal: {
    bg: "from-[#0F7A6E] to-[#0d9488]",
    glow: "bg-[#0F7A6E]/15",
    chip: "bg-[#0F7A6E]/8 text-[#0F7A6E] ring-[#0F7A6E]/20",
  },
  amber: {
    bg: "from-[#F59E0B] to-amber-600",
    glow: "bg-[#F59E0B]/15",
    chip: "bg-[#F59E0B]/10 text-amber-700 ring-amber-500/20",
  },
  navy: {
    bg: "from-[#0F172A] to-slate-700",
    glow: "bg-[#0F172A]/10",
    chip: "bg-slate-100 text-slate-700 ring-slate-300/40",
  },
};

export function PinoServices() {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-24 lg:py-32">
      {/* Decorative */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#0F7A6E]/6 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-[#F59E0B]/5 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 grid-pattern-dark opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F7A6E]/10 to-[#0d9488]/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0F7A6E] ring-1 ring-inset ring-[#0F7A6E]/15">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F7A6E]" />
            Our Services
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            Complete Biomedical Equipment Solutions
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            End-to-end equipment services backed by 5 years of hands-on
            experience and 100+ parts successfully serviced. Our small,
            dedicated team combines deep technical expertise with genuine parts
            and rigorous testing protocols.
          </p>
        </div>

        {/* Bento-style grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            const accent = accentStyles[service.accent];
            const layout =
              idx === 0 ? "lg:col-span-3"
              : idx === 1 ? "lg:col-span-3"
              : idx === 2 ? "lg:col-span-2"
              : idx === 3 ? "lg:col-span-2"
              : "lg:col-span-2";

            return (
              <div
                key={service.title}
                className={`reveal hover-lift group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-sm ${layout}`}
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full ${accent.glow} blur-2xl transition-all duration-500 group-hover:scale-150`} />
                <div className="relative flex h-full flex-col">
                  <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.bg} text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#0F172A]">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${accent.chip}`}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          {/* CTA card */}
          <div
            className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F7A6E] via-[#0d9488] to-[#14b8a6] p-7 text-white shadow-xl lg:col-span-6"
            style={{ transitionDelay: "400ms" }}
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#F59E0B]/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <h3 className="font-heading text-2xl font-bold sm:text-3xl">
                  Need a Custom Solution?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
                  Every healthcare facility has unique equipment needs. Chat with
                  us on WhatsApp for a tailored service plan that fits your
                  budget and operational requirements.
                </p>
              </div>
              <a
                href={customQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#0F7A6E] shadow-lg transition-all hover:bg-amber-50 hover:scale-105"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                Get a Custom Quote
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
