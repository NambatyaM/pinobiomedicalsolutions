"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon, buildWhatsAppLink, PINO_WHATSAPP_NUMBER } from "@/components/whatsapp";
import { cn } from "@/lib/utils";

const whatsappUrl = buildWhatsAppLink(
  PINO_WHATSAPP_NUMBER,
  "Hello PINO Biomedical Solutions, I'd like to inquire about your services."
);

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={cn(
        "group fixed bottom-6 right-6 z-50 flex items-center gap-3 transition-all duration-500",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-16 opacity-0"
      )}
    >
      {/* Tooltip label */}
      <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-lg ring-1 ring-slate-200 transition-all group-hover:scale-105 sm:block">
        Chat with us
      </span>

      {/* Button with pulse */}
      <span className="pulse-ring relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-600/40 transition-all group-hover:scale-110 group-hover:bg-[#1ebe5b]">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  );
}
