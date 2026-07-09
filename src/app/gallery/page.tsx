"use client";

import { useState, useMemo } from "react";
import { PinoNavbar } from "@/components/pino-navbar";
import { PinoFooter } from "@/components/pino-footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { WhatsAppIcon, buildWhatsAppLink, PINO_WHATSAPP_NUMBER } from "@/components/whatsapp";
import { equipment, equipmentCategories } from "@/lib/equipment";
import { useReveal } from "@/hooks/use-reveal";
import { ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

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

const inquireUrl = buildWhatsAppLink(
  PINO_WHATSAPP_NUMBER,
  "Hello PINO Biomedical Solutions, I'd like to inquire about equipment availability and pricing."
);

export default function GalleryPage() {
  useReveal();
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<typeof equipment[number] | null>(null);

  const filteredEquipment = useMemo(() => {
    if (activeCategory === "All") return equipment;
    return equipment.filter((e) => e.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-white">
      <PinoNavbar />

      {/* Page header */}
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="absolute inset-0 mesh-gradient opacity-95" />
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-50" />
        <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#F59E0B]/20 blur-[120px]" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-[#14b8a6]/30 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#gallery"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
              Equipment Gallery
            </span>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Our Available Equipment
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/90">
              Browse the full catalogue of biomedical and medical equipment we
              service, repair, and supply to healthcare facilities across Uganda
              and East Africa. Each item below is real equipment from our
              inventory — contact us on WhatsApp for availability, pricing, or
              to request a service.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={inquireUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-green-600/30 transition-all hover:bg-[#1ebe5b] hover:scale-105"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Inquire on WhatsApp
              </a>
              <div className="text-sm text-white/80">
                <span className="font-bold text-white">{equipment.length}</span> items available
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
            <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,30 1440,20 L1440,80 L0,80 Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter chips */}
          <div className="reveal flex flex-wrap items-center justify-center gap-2">
            {equipmentCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-semibold transition-all",
                  activeCategory === category
                    ? "bg-gradient-to-r from-[#0F7A6E] to-[#0d9488] text-white shadow-lg shadow-[#0F7A6E]/25"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {category}
                {activeCategory === category && (
                  <span className="ml-2 text-white/80">
                    ({category === "All" ? equipment.length : equipment.filter((e) => e.category === category).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Equipment grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEquipment.map((item, idx) => (
              <figure
                key={item.src}
                className="reveal group relative cursor-pointer overflow-hidden rounded-3xl shadow-lg shadow-slate-200/60 ring-1 ring-slate-200/50"
                style={{ transitionDelay: `${idx * 50}ms` }}
                onClick={() => setLightboxItem(item)}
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
                <div className="absolute left-4 top-4 z-10">
                  <span className={cn(
                    "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-lg",
                    categoryColors[item.category] || "bg-[#0F7A6E] text-white"
                  )}>
                    {item.category}
                  </span>
                </div>

                {/* Caption */}
                <figcaption className="absolute inset-x-0 bottom-0 z-10 p-6">
                  <h3 className="font-heading text-xl font-bold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/80 line-clamp-2">
                    {item.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {filteredEquipment.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-slate-500">No equipment found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F7A6E] via-[#0d9488] to-[#14b8a6] p-8 text-white shadow-xl sm:p-12">
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#F59E0B]/20 blur-3xl" />
            <div className="relative flex flex-col items-center text-center">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Don&apos;t see what you need?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                We service and supply a wide range of biomedical equipment
                beyond what&apos;s listed here. Reach out on WhatsApp with your
                specific requirements and our team will be happy to help.
              </p>
              <a
                href={inquireUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#0F7A6E] shadow-lg transition-all hover:bg-amber-50 hover:scale-105"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                Ask us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <PinoFooter />
      <FloatingWhatsApp />

      {/* Lightbox modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <button
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={() => setLightboxItem(null)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              <div className="aspect-square md:aspect-auto md:h-full">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-8">
                <span className={cn(
                  "mb-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider",
                  categoryColors[lightboxItem.category] || "bg-[#0F7A6E] text-white"
                )}>
                  {lightboxItem.category}
                </span>
                <h3 className="font-heading text-2xl font-bold text-[#0F172A]">
                  {lightboxItem.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {lightboxItem.description}
                </p>
                <a
                  href={buildWhatsAppLink(
                    PINO_WHATSAPP_NUMBER,
                    `Hello PINO Biomedical Solutions, I'd like to inquire about the ${lightboxItem.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#1ebe5b]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Inquire about this item
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
