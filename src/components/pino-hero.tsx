"use client";

import { Phone, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export function PinoHero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
      style={{
        background:
          "linear-gradient(135deg, #0F7A6E 0%, #0a5d54 45%, #0F172A 100%)",
      }}
    >
      {/* Decorative grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Decorative dot pattern on right side */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/4 opacity-30 dot-pattern hidden md:block" />

      {/* Decorative glowing orbs */}
      <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#F59E0B]/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-[#0F7A6E]/40 blur-3xl" />
      <div className="pointer-events-none absolute right-1/3 top-1/2 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

      {/* Vertical accent bar of dots (right side) - echoes business card design */}
      <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-6 lg:flex">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-3 w-3 rounded-full bg-white/70 ring-4 ring-white/10"
            style={{ animation: `fadeIn 1s ease-out ${i * 0.2}s both` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md"
            style={{ animation: "fadeInUp 0.6s ease-out 0.1s both" }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F59E0B] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            </span>
            Serving Entebbe, Kampala &amp; East Africa
          </div>

          <h1
            className="font-heading text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ animation: "fadeInUp 0.7s ease-out 0.2s both" }}
          >
            Reliable Biomedical Equipment Care{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#F59E0B] to-amber-300 bg-clip-text text-transparent">
                You Can Trust
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C70 3 230 3 298 9"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            className="mt-8 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl"
            style={{ animation: "fadeInUp 0.7s ease-out 0.35s both" }}
          >
            Professional repair, maintenance, and technical advisory services for
            hospitals, clinics, and healthcare facilities. A dedicated small
            team with{" "}
            <span className="font-semibold text-white">5 years of hands-on experience</span>{" "}
            and a proven track record across{" "}
            <span className="font-semibold text-white">100+ equipment parts serviced</span>.
          </p>

          <div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{ animation: "fadeInUp 0.7s ease-out 0.5s both" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-8 py-4 text-base font-bold text-white shadow-xl shadow-amber-500/30 transition-all hover:bg-amber-500 hover:shadow-2xl hover:shadow-amber-500/50"
            >
              Request Service
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+256761300281"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/60"
            >
              <Phone className="h-5 w-5" />
              Call +256 761 300281
            </a>
          </div>

          {/* Trust indicators */}
          <div
            className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4"
            style={{ animation: "fadeInUp 0.7s ease-out 0.65s both" }}
          >
            {[
              { value: "5+", label: "Years Experience" },
              { value: "100+", label: "Parts Serviced" },
              { value: "50+", label: "Facilities Served" },
              { value: "24/7", label: "Emergency Support" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-heading text-3xl font-extrabold text-white lg:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs text-white/70 sm:text-sm">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Trust badges row */}
          <div
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
            style={{ animation: "fadeInUp 0.7s ease-out 0.8s both" }}
          >
            {[
              { icon: ShieldCheck, text: "Certified Technicians" },
              { icon: Sparkles, text: "Genuine Parts Only" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-white/80">
                <Icon className="h-4 w-4 text-[#F59E0B]" />
                {text}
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
