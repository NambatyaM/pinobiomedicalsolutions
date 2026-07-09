"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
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
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-slate-200/50"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <a href="#home" aria-label="PINO Biomedical Solutions home" className="transition-transform hover:scale-105">
            <PinoLogo variant={scrolled ? "dark" : "dark"} />
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-[#0F7A6E]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-green-600/30 transition-all hover:bg-[#1ebe5b] hover:shadow-lg hover:shadow-green-600/40"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Get a Quote
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="space-y-1 border-t border-slate-100 bg-white px-2 pb-4 pt-2 shadow-lg">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#0F7A6E]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={quoteWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-center text-sm font-bold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Get a Quote
              </a>
              <a
                href="tel:+256761300281"
                className="mt-1 flex items-center justify-center gap-2 rounded-full border-2 border-[#0F7A6E] px-6 py-3 text-center text-sm font-bold text-[#0F7A6E]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
