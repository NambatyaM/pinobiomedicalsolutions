"use client";

import { Phone, ArrowRight, ShieldCheck, Sparkles, Star } from "lucide-react";
import { WhatsAppIcon, buildWhatsAppLink, PINO_WHATSAPP_NUMBER } from "@/components/whatsapp";

const quoteWhatsAppUrl = buildWhatsAppLink(
  PINO_WHATSAPP_NUMBER,
  "Hello PINO Biomedical Solutions, I'd like to request a service."
);

export function PinoHero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 mesh-gradient opacity-95" />

      {/* Grid pattern overlay */}
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />

      {/* Glowing orbs */}
      <div className="pointer-events-none absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#F59E0B]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-[#14b8a6]/30 blur-[100px]" />
      <div className="pointer-events-none absolute right-1/3 top-1/2 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

      {/* Vertical accent dots (right side) */}
      <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-5 lg:flex">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-2.5 w-2.5 rounded-full bg-white/80 ring-4 ring-white/15"
            style={{ animation: `fadeIn 1s ease-out ${i * 0.2}s both` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xl"
            style={{ animation: "fadeInUp 0.6s ease-out 0.1s both" }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F59E0B] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            </span>
            Trusted biomedical experts in Entebbe, Uganda
          </div>

          {/* Headline */}
          <h1
            className="font-heading text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ animation: "fadeInUp 0.7s ease-out 0.2s both" }}
          >
            Reliable Biomedical
            <br className="hidden sm:block" />{" "}
            Equipment Care{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-amber-300 via-[#F59E0B] to-amber-400 bg-clip-text text-transparent">
                You Can Trust
              </span>
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C70 3 230 3 298 9"
                  stroke="#F59E0B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl"
            style={{ animation: "fadeInUp 0.7s ease-out 0.35s both" }}
          >
            Professional repair, maintenance, and technical advisory for
            hospitals and clinics. A dedicated small team with{" "}
            <span className="font-semibold text-white">5 years of experience</span>{" "}
            and{" "}
            <span className="font-semibold text-white">100+ parts serviced</span>{" "}
            across East Africa.
          </p>

          {/* CTAs */}
          <div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animation: "fadeInUp 0.7s ease-out 0.5s both" }}
          >
            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-8 py-4 text-base font-bold text-white shadow-2xl shadow-amber-500/40 transition-all hover:bg-amber-400 hover:scale-105 sm:w-auto"
            >
              Request Service
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+256741308281"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-xl transition-all hover:bg-white/20 hover:border-white/50 sm:w-auto"
            >
              <Phone className="h-5 w-5" />
              Call +256 741 308 281
            </a>
          </div>

          {/* Trust badges */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
            style={{ animation: "fadeInUp 0.7s ease-out 0.65s both" }}
          >
            {[
              { icon: ShieldCheck, text: "Certified Technicians" },
              { icon: Sparkles, text: "Genuine Parts Only" },
              { icon: Star, text: "5+ Years Experience" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm font-medium text-white/85">
                <Icon className="h-4 w-4 text-[#F59E0B]" />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Stats strip — floating glass card */}
        <div
          className="mt-16 reveal-scale"
          style={{ animation: "fadeInUp 0.9s ease-out 0.8s both" }}
        >
          <div className="glass-dark mx-auto grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/15 sm:grid-cols-4">
            {[
              { value: "5+", label: "Years Experience" },
              { value: "100+", label: "Parts Serviced" },
              { value: "50+", label: "Facilities Served" },
              { value: "24/7", label: "Emergency Support" },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className="bg-white/5 px-6 py-7 text-center transition-colors hover:bg-white/10"
              >
                <p className="font-heading text-3xl font-extrabold text-white lg:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-white/65 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" className="w-full" preserveAspectRatio="none">
          <path
            d="M0,60 C360,100 720,10 1080,50 C1260,70 1380,35 1440,25 L1440,100 L0,100 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
