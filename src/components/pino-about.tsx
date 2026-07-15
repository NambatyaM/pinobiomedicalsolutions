"use client";

import { useState } from "react";
import { CheckCircle2, Award, MapPin, Users, Wrench, Sparkles, X, ShieldCheck, ExternalLink } from "lucide-react";

export function PinoAbout() {
  const [showCertificate, setShowCertificate] = useState(false);
  return (
    <section id="about" className="relative overflow-hidden bg-[#F8FAFC] py-24 lg:py-32">
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-[#0F7A6E]/6 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-[#F59E0B]/6 blur-[100px]" />
      <div className="pointer-events-none absolute inset-0 grid-pattern-dark opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text column */}
          <div className="reveal-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F7A6E]/10 to-[#0d9488]/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0F7A6E] ring-1 ring-inset ring-[#0F7A6E]/15">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0F7A6E]" />
              About Us
            </span>
            <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
              A Dedicated Small Team Committed to Healthcare Equipment Reliability
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              PINO Biomedical Solutions is a focused, close-knit team of
              biomedical technicians based in Kitala, Entebbe, Uganda. With{" "}
              <span className="font-semibold text-[#0F7A6E]">
                5 years of hands-on experience
              </span>{" "}
              in the field, we have successfully serviced over{" "}
              <span className="font-semibold text-[#0F7A6E]">100 equipment parts</span>{" "}
              across hospitals, clinics, and healthcare programs in the region.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Being a small team is our advantage. Every project receives
              personal attention from experienced technicians who take ownership
              of the work. We understand that functioning equipment directly
              impacts patient care, which is why we treat every repair,
              installation, and maintenance visit with the same level of
              precision and dedication.
            </p>

            {/* Stats cards */}
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {[
                { icon: Award, value: "5+", label: "Years Experience" },
                { icon: Wrench, value: "100+", label: "Parts Serviced" },
                { icon: Users, value: "Small", label: "Dedicated Team" },
              ].map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="reveal-scale group rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0F7A6E]/10"
                >
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F7A6E]/10 to-[#0d9488]/10 text-[#0F7A6E] transition-transform group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-heading text-2xl font-extrabold text-[#0F172A]">
                    {value}
                  </p>
                  <p className="text-xs font-medium text-slate-500">{label}</p>
                </div>
              ))}
            </div>

            {/* Lead technician card */}
            <div className="reveal mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="relative shrink-0">
                  <div className="h-16 w-16 overflow-hidden rounded-2xl ring-2 ring-[#0F7A6E]/20">
                    <img
                      src="/team/team-11.jpg"
                      alt="Kyanamira Chrispine portrait"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#F59E0B] ring-2 ring-white">
                    <Sparkles className="h-3 w-3 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                    Kyanamira Chrispine
                  </h3>
                  <p className="text-sm font-semibold text-[#0F7A6E]">
                    Lead Biomedical Technician
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Chrispine leads our team with extensive hands-on experience
                    servicing critical medical equipment across Ugandan
                    healthcare facilities. His commitment to precision, safety,
                    and continuous learning drives our service quality every
                    single day.
                  </p>
                </div>
              </div>

              {/* Certificate showcase */}
              <div className="mt-5 rounded-2xl border border-[#0F7A6E]/15 bg-gradient-to-br from-[#0F7A6E]/5 to-[#0d9488]/5 p-5">
                <div className="flex items-start gap-4">
                  {/* Certificate thumbnail */}
                  <button
                    onClick={() => setShowCertificate(true)}
                    className="group relative h-24 w-32 shrink-0 overflow-hidden rounded-lg border-2 border-[#0F7A6E]/20 shadow-md transition-all hover:border-[#0F7A6E] hover:shadow-lg"
                    aria-label="View certificate"
                  >
                    <img
                      src="/team/certificate.jpg"
                      alt="Biomedical Engineering Certificate of Completion"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/0 transition-colors group-hover:bg-[#0F172A]/40">
                      <ExternalLink className="h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </button>
                  {/* Certificate details */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-[#0F7A6E]" />
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0F7A6E]">
                        Certified Professional
                      </p>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-[#0F172A]">
                      Certificate of Completion — Biomedical Engineering
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Issued by <span className="font-semibold">Amalthea Trust Engineering Training, UK</span> in collaboration with <span className="font-semibold">Kyambogo University</span>. Completed modules: Safe Use of Electrical &amp; Medical Equipment, Electrical Safety Testing of Medical Devices, Introduction to Medical Gasses, and Anaesthetic Machine.
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-400">
                      Awarded 27th February 2026
                    </p>
                  </div>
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
            {/* Main image with modern frame */}
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-slate-300/60 ring-1 ring-slate-200/50">
              <img
                src="/team/team-11.jpg"
                alt="Kyanamira Chrispine, Lead Biomedical Technician at PINO Biomedical Solutions"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 via-transparent to-transparent" />
              {/* Name overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-heading text-xl font-bold text-white">Kyanamira Chrispine</p>
                <p className="text-sm font-semibold text-[#5eead4]">Lead Biomedical Technician</p>
              </div>
            </div>

            {/* Floating experience badge */}
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-xl ring-1 ring-slate-100 sm:block float">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-amber-600 text-white shadow-lg">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-[#0F172A]">
                    5+ Years
                  </p>
                  <p className="text-xs text-slate-500">Field Experience</p>
                </div>
              </div>
            </div>

            {/* Floating parts badge */}
            <div className="absolute -top-4 -right-4 hidden rounded-2xl bg-gradient-to-br from-[#0F7A6E] to-[#0d9488] p-5 text-white shadow-xl sm:block float-delayed">
              <div className="flex items-center gap-3">
                <Wrench className="h-7 w-7 text-[#F59E0B]" />
                <div>
                  <p className="font-heading text-2xl font-extrabold">100+</p>
                  <p className="text-xs text-white/80">Parts Serviced</p>
                </div>
              </div>
            </div>

            {/* Decorative ring */}
            <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full border-4 border-[#0F7A6E]/15" />
            <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full border-4 border-[#F59E0B]/15" />
          </div>
        </div>
      </div>

      {/* Certificate lightbox modal */}
      {showCertificate && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F172A]/90 p-4 backdrop-blur-sm"
          onClick={() => setShowCertificate(false)}
        >
          <button
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={() => setShowCertificate(false)}
            aria-label="Close certificate"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/team/certificate.jpg"
              alt="Biomedical Engineering Certificate of Completion — Kyanamira Chrispine"
              className="w-full"
            />
          </div>
        </div>
      )}
    </section>
  );
}
