"use client";

import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from "lucide-react";
import { PinoLogo } from "@/components/pino-logo";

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

export function PinoFooter() {
  return (
    <footer className="bg-[#0F172A] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              Professional biomedical equipment repair, maintenance, and advisory
              services serving healthcare facilities across Uganda and East
              Africa.
            </p>
            {/* Social icons */}
            <div className="mt-6 flex gap-3">
              {[Facebook, Linkedin, Twitter].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  aria-label="Social media"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition-all hover:bg-[#0F7A6E] hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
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
                    className="text-sm text-slate-400 transition-colors hover:text-[#0F7A6E]"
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
                    className="text-sm text-slate-400 transition-colors hover:text-[#0F7A6E]"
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
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F7A6E]" />
                <span className="text-sm text-slate-400">
                  Kitala, Entebbe, Uganda
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0F7A6E]" />
                <div className="flex flex-col">
                  <a
                    href="tel:+256761300281"
                    className="text-sm text-slate-400 transition-colors hover:text-[#0F7A6E]"
                  >
                    +256 761 300281
                  </a>
                  <a
                    href="tel:+256767729102"
                    className="text-sm text-slate-400 transition-colors hover:text-[#0F7A6E]"
                  >
                    +256 767 729102
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0F7A6E]" />
                <a
                  href="mailto:josephchrispine7@gmail.com"
                  className="text-sm text-slate-400 transition-colors hover:text-[#0F7A6E] break-all"
                >
                  josephchrispine7@gmail.com
                </a>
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
