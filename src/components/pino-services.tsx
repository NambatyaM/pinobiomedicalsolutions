"use client";

import {
  Wrench,
  ShoppingBag,
  Headphones,
  Lightbulb,
  Wind,
  type LucideIcon,
} from "lucide-react";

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
    <section id="services" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-block rounded-full bg-[#0F7A6E]/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0F7A6E]">
            Our Services
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
            Complete Biomedical Equipment Solutions
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            From routine maintenance to complex repairs and strategic advisory,
            PINO Biomedical Solutions delivers end-to-end equipment services that
            keep healthcare facilities operating at peak performance. Our
            certified technicians combine deep technical expertise with genuine
            parts and rigorous testing protocols to ensure every device meets
            clinical safety standards.
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = service.icon;
            const isWide = idx === 0 || idx === 4; // First and last span 2 cols on large screens

            return (
              <div
                key={service.title}
                className={`reveal hover-lift group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm ${
                  isWide ? "lg:col-span-2 lg:flex lg:items-start lg:gap-6" : ""
                }`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="mb-5 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0F7A6E] text-white shadow-lg shadow-teal-600/20 transition-colors group-hover:bg-[#0a5d54]">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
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
                        className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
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
          <div className="reveal hover-lift group flex flex-col justify-center rounded-2xl bg-gradient-to-br from-[#0F7A6E] to-[#0a5d54] p-8 text-white shadow-lg" style={{ transitionDelay: "400ms" }}>
            <h3 className="font-heading text-2xl font-bold">
              Need a Custom Solution?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Every healthcare facility has unique equipment needs. Contact us
              for a tailored service plan that fits your budget and operational
              requirements.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-amber-600"
            >
              Get a Custom Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
