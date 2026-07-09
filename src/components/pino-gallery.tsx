"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { equipment } from "@/lib/equipment";

// Show 8 featured equipment items on the homepage — a mix of client photos and web-sourced references
const featuredEquipment = [
  equipment[0],  // Wrist BP Monitor
  equipment[6],  // Mindray Portable Ultrasound
  equipment[10], // Multi-Parameter Patient Monitor
  equipment[14], // Oxygen Concentrator
  equipment[18], // Infusion Pump
  equipment[22], // Electric Hospital Bed
  equipment[26], // Autoclave Sterilizer
  equipment[30], // Fingertip Pulse Oximeter
];

const categoryColors: Record<string, string> = {
  Diagnostic: "bg-[#0F7A6E] text-white",
  Imaging: "bg-[#0d9488] text-white",
  Cardiac: "bg-[#F59E0B] text-white",
  Laboratory: "bg-[#0F172A] text-white",
  Dental: "bg-slate-700 text-white",
  "Surgical Instruments": "bg-amber-600 text-white",
  Examination: "bg-[#0F7A6E] text-white",
  Accessories: "bg-slate-600 text-white",
  "Hospital Furniture": "bg-[#0d9488] text-white",
  Monitoring: "bg-teal-600 text-white",
  Suction: "bg-cyan-700 text-white",
  Respiratory: "bg-sky-700 text-white",
  Surgical: "bg-amber-700 text-white",
  Infusion: "bg-indigo-700 text-white",
  Theatre: "bg-slate-800 text-white",
  Furniture: "bg-emerald-700 text-white",
  Sterilization: "bg-rose-700 text-white",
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
            Available Equipment
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            Equipment We Service &amp; Supply
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            A selection of the biomedical and medical equipment we have
            available for service, repair, and supply. From diagnostic tools and
            imaging machines to surgical instruments and examination furniture,
            our small team has hands-on experience keeping healthcare facilities
            fully operational.
          </p>
        </div>

        {/* Featured equipment grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredEquipment.map((item, idx) => (
            <figure
              key={item.src}
              className="reveal group relative overflow-hidden rounded-2xl shadow-lg shadow-slate-200/60 ring-1 ring-slate-200/50"
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95" />

              {/* Category badge */}
              <div className="absolute left-3 top-3 z-10">
                <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-lg ${categoryColors[item.category] || "bg-[#0F7A6E] text-white"}`}>
                  {item.category}
                </span>
              </div>

              {/* Caption */}
              <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5">
                <h3 className="font-heading text-lg font-bold text-white">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-white/80 line-clamp-2">
                  {item.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* View all equipment CTA */}
        <div className="reveal mt-12 text-center">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F7A6E] to-[#0d9488] px-8 py-4 text-base font-bold text-white shadow-lg shadow-[#0F7A6E]/25 transition-all hover:shadow-xl hover:shadow-[#0F7A6E]/40 hover:scale-105"
          >
            View Full Equipment Gallery
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
