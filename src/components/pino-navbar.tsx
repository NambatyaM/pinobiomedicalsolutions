"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { PinoLogo } from "@/components/pino-logo";
import { WhatsAppIcon, buildWhatsAppLink, PINO_WHATSAPP_NUMBER } from "@/components/whatsapp";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const quoteWhatsAppUrl = buildWhatsAppLink(
  PINO_WHATSAPP_NUMBER,
  "Hello PINO Biomedical Solutions, I'd like to get a quote for biomedical equipment services."
);

export function PinoNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "py-2"
          : "py-3"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={cn(
            "flex h-16 items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-6",
            scrolled
              ? "glass shadow-lg shadow-slate-900/5"
              : "bg-white/70 backdrop-blur-md shadow-sm shadow-slate-900/5"
          )}
        >
          <a href="#home" aria-label="PINO Biomedical Solutions home" className="transition-transform hover:scale-105">
            <PinoLogo variant="dark" />
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#0F7A6E]/8 hover:text-[#0F7A6E]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#1ebe5b] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-green-500/25 transition-all hover:shadow-xl hover:shadow-green-500/40 hover:scale-105"
            >
              <WhatsAppIcon className="h-4 w-4 transition-transform group-hover:rotate-12" />
              Get a Quote
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-xl p-2 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <div className="relative h-5 w-5">
              <Menu className={cn("absolute inset-0 h-5 w-5 transition-all duration-300", isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100")} />
              <X className={cn("absolute inset-0 h-5 w-5 transition-all duration-300", isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0")} />
            </div>
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-500 lg:hidden",
            isOpen ? "mt-2 max-h-[480px] opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="space-y-1 rounded-2xl glass p-4 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-[#0F7A6E]/8 hover:text-[#0F7A6E]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#25D366] to-[#1ebe5b] px-6 py-3 text-center text-sm font-bold text-white shadow-lg"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
