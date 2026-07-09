"use client";

import {
  Wrench,
  ShoppingBag,
  Headphones,
  Lightbulb,
  Wind,
  ArrowRight,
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
}

const services: Service[] = [
  {
    icon: Wrench,
    title: "Comprehensive Equipment Services",
    description:
      "Expert repair, troubleshooting, and preventive maintenance for all types of biomedical and medical equipment to keep your facility running smoothly and safely.",
    features: ["Repair & Troubleshooting", "Preventive Maintenance", "Calibration & Testing"],
  },
  {
    icon: ShoppingBag,
    title: "Device Sales, Installation & Training",
    description:
      "Supply of genuine biomedical devices and equipment, professional installation at your facility, and comprehensive user training for your medical staff.",
    features: ["Quality Equipment Sales", "Professional Installation", "Staff User Training"],
  },
  {
    icon: Headphones,
    title: "Advanced Technical Support",
    description:
      "Dedicated technical support for complex equipment issues, system diagnostics, firmware updates, and ongoing performance optimization across your inventory.",
    features: ["Remote Diagnostics", "System Optimization", "Firmware Updates"],
  },
  {
    icon: Lightbulb,
    title: "Professional Biomedical Advisory",
    description:
      "Strategic advisory services for healthcare facilities on equipment procurement planning, lifecycle management, compliance, and technology upgrade roadmaps.",
    features: ["Procurement Planning", "Compliance Guidance", "Technology Roadmaps"],
  },
  {
    icon: Wind,
    title: "AC Maintenance & Refrigeration",
    description:
      "Specialized maintenance for air conditioning systems and refrigeration units critical to hospital operations, laboratory environments, and equipment rooms.",
    features: ["AC Servicing", "Refrigeration Repair", "Climate Control"],
  },
];

export function PinoServices() {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-24 lg:py-32">
      {/* Decorative element */}
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#0F7A6E]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0F7A6E]/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0F7A6E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F7A6E]" />
            Our Services
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
            Complete Biomedical Equipment Solutions
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            From routine maintenance to complex repairs and strategic advisory,
            PINO Biomedical Solutions delivers end-to-end equipment services
            backed by 5 years of hands-on field experience and 100+ equipment
            parts successfully serviced. Our small, dedicated team combines deep
            technical expertise with genuine parts and rigorous testing
            protocols.
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = service.icon;
            const isWide = idx === 0 || idx === 4;

            return (
              <div
                key={service.title}
                className={`reveal hover-lift group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-sm ${
                  isWide ? "lg:col-span-2 lg:flex lg:items-start lg:gap-6" : ""
                }`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {/* Hover gradient accent */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#0F7A6E]/5 blur-2xl transition-all group-hover:bg-[#0F7A6E]/15" />

                <div className="relative mb-5 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F7A6E] to-[#0a5d54] text-white shadow-lg shadow-teal-600/20 transition-all group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-7 w-7" />
                </div>
                <div className="relative">
                  <h3 className="font-heading text-xl font-bold text-[#0F172A]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200/60 transition-colors group-hover:bg-[#0F7A6E]/5 group-hover:text-[#0F7A6E]"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          {/* CTA card to fill the grid */}
          <div
            className="reveal hover-lift group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F7A6E] to-[#0a5d54] p-8 text-white shadow-lg"
            style={{ transitionDelay: "400ms" }}
          >
            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[#F59E0B]/20 blur-2xl" />

            <div className="relative">
              <h3 className="font-heading text-2xl font-bold">
                Need a Custom Solution?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Every healthcare facility has unique equipment needs. Contact us
                for a tailored service plan that fits your budget and operational
                requirements.
              </p>
              <a
                href={customQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-amber-500"
              >
                Get a Custom Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
