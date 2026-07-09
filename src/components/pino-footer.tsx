"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { PinoLogo } from "@/components/pino-logo";
import { WhatsAppIcon, buildWhatsAppLink, PINO_WHATSAPP_NUMBER } from "@/components/whatsapp";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const serviceLinks = [
  "Equipment Repair",
  "Preventive Maintenance",
  "Device Sales & Installation",
  "Technical Support",
  "Biomedical Advisory",
  "AC & Refrigeration",
];

const whatsappUrl = buildWhatsAppLink(
  PINO_WHATSAPP_NUMBER,
  "Hello PINO Biomedical Solutions, I'd like to connect with you."
);

export function PinoFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0F172A] pt-20 pb-8">
      {/* Decorative top gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0d9488]/50 to-transparent" />
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#0d9488]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#F59E0B]/8 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <PinoLogo variant="light" showText={false} className="mb-4" />
            <div className="mb-4">
              <h3 className="font-heading text-xl font-extrabold text-white">
                PINO Biomedical Solutions
              </h3>
              <p className="text-sm text-slate-400">
                Comprehensive Equipment Services for Healthcare Facilities
              </p>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              A dedicated small team with 5 years of experience and 100+
              equipment parts serviced across Uganda and East Africa.
            </p>

            {/* WhatsApp connect */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-green-900/30 transition-all hover:bg-[#1ebe5b] hover:scale-105"
            >
              <WhatsAppIcon className="h-4 w-4 transition-transform group-hover:rotate-12" />
              Connect with us on WhatsApp
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-[#0d9488]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 transition-colors hover:text-[#0d9488]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact Info
            </h4>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0d9488]" />
                <span className="text-sm text-slate-400">
                  Kitala, Entebbe, Uganda
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0d9488]" />
                <div className="flex flex-col">
                  <a
                    href="tel:+256761300281"
                    className="text-sm text-slate-400 transition-colors hover:text-[#0d9488]"
                  >
                    +256 761 300281
                  </a>
                  <a
                    href="tel:+256767729102"
                    className="text-sm text-slate-400 transition-colors hover:text-[#0d9488]"
                  >
                    +256 767 729102
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0d9488]" />
                <a
                  href="mailto:josephchrispine7@gmail.com"
                  className="text-sm text-slate-400 transition-colors hover:text-[#0d9488] break-all"
                >
                  josephchrispine7@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]" />
                <div className="flex flex-col">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-400 transition-colors hover:text-[#25D366]"
                  >
                    +256 741 308 281
                  </a>
                  <span className="text-xs text-slate-500">WhatsApp</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} PINO Biomedical Solutions. All
              rights reserved.
            </p>
            <p className="text-sm text-slate-500">
              Led by Kyanamira Chrispine, Lead Biomedical Technician
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
