"use client";

import { CheckCircle2, Award, MapPin } from "lucide-react";

export function PinoAbout() {
  return (
    <section id="about" className="bg-[#F8FAFC] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text column */}
          <div className="reveal-left">
            <span className="inline-block rounded-full bg-[#0F7A6E]/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0F7A6E]">
              About Us
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
              Keeping Healthcare Equipment Reliable &amp; Safe
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              PINO Biomedical Solutions is a trusted biomedical equipment
              service provider based in Kitala, Entebbe, Uganda. Our mission is
              to ensure that every piece of medical equipment in healthcare
              facilities across East Africa operates at peak reliability and
              safety, because we understand that functioning equipment directly
              impacts patient care and outcomes.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We serve hospitals, clinics, diagnostic centers, and healthcare
              programs with a full spectrum of services ranging from emergency
              repairs and preventive maintenance to equipment sales, professional
              installation, and technical training. Our approach combines
              certified technical expertise with genuine parts, rigorous testing,
              and a deep commitment to supporting the healthcare infrastructure
              of our region.
            </p>

            {/* Lead technician card */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0F7A6E] to-[#0a5d54] text-white">
                  <Award className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                    Kyanamira Chrispine
                  </h3>
                  <p className="text-sm font-semibold text-[#0F7A6E]">
                    Lead Biomedical Technician
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    With extensive hands-on experience servicing critical medical
                    equipment across Ugandan healthcare facilities, Chrispine
                    leads our technical team with a commitment to precision,
                    safety, and continuous learning in biomedical engineering.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature list */}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Certified biomedical technicians",
                "Genuine parts & rigorous testing",
                "Fast emergency response times",
                "Ongoing maintenance partnerships",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F7A6E]" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
              <MapPin className="h-4 w-4 text-[#0F7A6E]" />
              Kitala, Entebbe, Uganda
            </div>
          </div>

          {/* Image column */}
          <div className="reveal-right relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-slate-300/60">
              <img
                src="/images/about-technician.png"
                alt="Professional African biomedical technician inspecting a hospital dialysis machine"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/30 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-6 shadow-xl sm:block">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F59E0B]/10">
                  <Award className="h-6 w-6 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-[#0F172A]">
                    10+ Years
                  </p>
                  <p className="text-xs text-slate-500">Field Experience</p>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full border-4 border-[#0F7A6E]/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
