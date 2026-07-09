"use client";

import { PinoNavbar } from "@/components/pino-navbar";
import { PinoHero } from "@/components/pino-hero";
import { PinoServices } from "@/components/pino-services";
import { PinoAbout } from "@/components/pino-about";
import { PinoTeam } from "@/components/pino-team";
import { PinoGallery } from "@/components/pino-gallery";
import { PinoWhyChoose } from "@/components/pino-why-choose";
import { PinoContact } from "@/components/pino-contact";
import { PinoFooter } from "@/components/pino-footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { useReveal } from "@/hooks/use-reveal";

export default function Home() {
  useReveal();

  return (
    <main className="min-h-screen bg-white">
      <PinoNavbar />
      <PinoHero />
      <PinoServices />
      <PinoAbout />
      <PinoTeam />
      <PinoGallery />
      <PinoWhyChoose />
      <PinoContact />
      <PinoFooter />
      <FloatingWhatsApp />
    </main>
  );
}
