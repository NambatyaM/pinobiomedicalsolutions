"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import { WhatsAppIcon, buildWhatsAppLink, PINO_WHATSAPP_NUMBER } from "@/components/whatsapp";

export function PinoContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `*New Inquiry — PINO Biomedical Solutions Website*

*Name:* ${formData.name}
*Email:* ${formData.email}

*Message:*
${formData.message}`;

    const url = buildWhatsAppLink(PINO_WHATSAPP_NUMBER, message);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 8000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: "Location",
      value: "Kitala, Entebbe, Uganda",
      href: "https://maps.google.com/?q=Kitala+Entebbe+Uganda",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+256 741 308 281",
      href: "tel:+256741308281",
      sub: "+256 767 721 902",
      subHref: "tel:+256767721902",
    },
    {
      icon: Mail,
      label: "Email",
      value: "josephchrispine7@gmail.com",
      href: "mailto:josephchrispine7@gmail.com",
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon - Sat: 8:00 AM - 6:00 PM",
      sub: "Emergency support available",
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 mesh-gradient opacity-95" />
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-50" />
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#0F172A]/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            Contact Us
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Get in Touch with Our Team
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/90">
            Ready to schedule a service, request a quote, or discuss your
            facility&apos;s equipment needs? Fill out the form below and your
            message will be sent directly to our team via WhatsApp for the
            fastest response.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {/* Contact info column */}
          <div className="reveal-left space-y-4">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.label}
                  className="group flex items-start gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl transition-all hover:bg-white/15 hover:border-white/25"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="block text-base font-bold text-white transition-colors hover:text-[#F59E0B]"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-base font-bold text-white">{info.value}</p>
                    )}
                    {info.sub &&
                      (info.subHref ? (
                        <a
                          href={info.subHref}
                          className="block text-sm text-white/80 transition-colors hover:text-[#F59E0B]"
                        >
                          {info.sub}
                        </a>
                      ) : (
                        <p className="text-sm text-white/80">{info.sub}</p>
                      ))}
                  </div>
                </div>
              );
            })}

            {/* WhatsApp quick-connect card */}
            <a
              href={buildWhatsAppLink(
                PINO_WHATSAPP_NUMBER,
                "Hello PINO Biomedical Solutions, I'd like to inquire about your services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-[#25D366] p-5 text-white shadow-lg shadow-green-900/20 transition-all hover:bg-[#1ebe5b] hover:shadow-xl"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 transition-transform group-hover:scale-110">
                <WhatsAppIcon className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Chat with us
                </p>
                <p className="text-base font-bold text-white">
                  Connect on WhatsApp
                </p>
                <p className="text-sm text-white/80">+256 741 308 281</p>
              </div>
              <ExternalLink className="h-5 w-5 text-white/70 transition-transform group-hover:translate-x-1" />
            </a>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=32.4%2C0.0%2C32.6%2C0.15&layer=mapnik&marker=0.05%2C32.5"
                className="h-56 w-full border-0"
                loading="lazy"
                title="Map showing Kitala, Entebbe, Uganda"
              />
            </div>
          </div>

          {/* Contact form column */}
          <div className="reveal-right">
            <div className="overflow-hidden rounded-3xl bg-white p-8 shadow-2xl shadow-teal-900/20">
              <h3 className="font-heading text-2xl font-bold text-[#0F172A]">
                Send Us a Message
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Fill out the form below and your message will open in WhatsApp,
                ready to send to our team.
              </p>

              {submitted ? (
                <div className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-[#25D366]/10 p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <WhatsAppIcon className="h-9 w-9" />
                  </div>
                  <h4 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
                    WhatsApp Opened!
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Your message has been prepared in WhatsApp. Press the send
                    button in WhatsApp to deliver it to our team.
                  </p>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1ebe5b]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Re-open WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-3 text-xs text-slate-400 underline transition-colors hover:text-slate-600"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] outline-none transition-all focus:border-[#0F7A6E] focus:bg-white focus:ring-4 focus:ring-[#0F7A6E]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] outline-none transition-all focus:border-[#0F7A6E] focus:bg-white focus:ring-4 focus:ring-[#0F7A6E]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your equipment service needs..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] outline-none transition-all focus:border-[#0F7A6E] focus:bg-white focus:ring-4 focus:ring-[#0F7A6E]/10"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-white shadow-lg shadow-green-600/30 transition-all hover:bg-[#1ebe5b] hover:shadow-xl hover:scale-[1.02]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Send via WhatsApp
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    Opens WhatsApp with your message ready to send to{" "}
                    <span className="font-semibold">+256 741 308 281</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
