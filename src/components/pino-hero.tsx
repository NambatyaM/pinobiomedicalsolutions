"use client";

import { Phone, Wrench, ArrowRight } from "lucide-react";

export function PinoHero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
      style={{
        background:
          "linear-gradient(135deg, #0F7A6E 0%, #0a5d54 40%, #0F172A 100%)",
      }}
    >
      {/* Decorative dot pattern on right side */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/4 opacity-30 dot-pattern hidden md:block" />

      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-20 top-1/4 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-[#F59E0B]/10 blur-3xl" />

      {/* Vertical accent bar of dots (right side) */}
      <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col gap-6 lg:flex">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-3 w-3 rounded-full bg-white/60"
            style={{ animation: `fadeIn 1s ease-out ${i * 0.2}s both` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm"
            style={{ animation: "fadeInUp 0.6s ease-out 0.1s both" }}
          >
            <span className="flex h-2 w-2 rounded-full bg-[#F59E0B]" />
            Serving Entebbe, Kampala &amp; East Africa
          </div>

          <h1
            className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
            style={{ animation: "fadeInUp 0.7s ease-out 0.2s both" }}
          >
            Reliable Biomedical Equipment Care You Can Trust
          </h1>

          <p
            className="mt-6 text-lg leading-relaxed text-white/85 sm:text-xl"
            style={{ animation: "fadeInUp 0.7s ease-out 0.35s both" }}
          >
            Professional repair, maintenance, and technical advisory services for
            hospitals, clinics, and healthcare facilities. Based in Entebbe,
            serving the Kampala metropolitan area and across East Africa with
            genuine parts, certified expertise, and fast response times.
          </p>

          <div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{ animation: "fadeInUp 0.7s ease-out 0.5s both" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-8 py-4 text-base font-bold text-white shadow-xl shadow-amber-500/30 transition-all hover:bg-amber-600 hover:shadow-2xl hover:shadow-amber-500/40"
            >
              Request Service
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+256761300281"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/50"
            >
              <Phone className="h-5 w-5" />
              Call +256 761 300281
            </a>
          </div>

          {/* Trust indicators */}
          <div
            className="mt-14 flex flex-wrap gap-x-10 gap-y-4"
            style={{ animation: "fadeInUp 0.7s ease-out 0.65s both" }}
          >
            {[
              { label: "Years of Experience", value: "10+" },
              { label: "Healthcare Facilities Served", value: "50+" },
              { label: "Equipment Repaired", value: "1000+" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-heading text-3xl font-extrabold text-white">
                  {stat.value}
                </span>
                <span className="text-sm text-white/70">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
          <path
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,30 1440,20 L1440,80 L0,80 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
