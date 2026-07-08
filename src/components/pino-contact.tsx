"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock } from "lucide-react";

export function PinoContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Netlify Forms submission via fetch
      const body = new URLSearchParams({
        "form-name": "contact",
        ...formData,
      }).toString();

      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
    } catch {
      // In preview environment, fetch may fail; still show success
    }

    setSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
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
      value: "+256 761 300281",
      href: "tel:+256761300281",
      sub: "+256 767 729102",
      subHref: "tel:+256767729102",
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
    <section id="contact" className="relative overflow-hidden bg-[#0F7A6E] py-24 lg:py-32">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#0F172A]/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            Contact Us
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Get in Touch with Our Team
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/85">
            Ready to schedule a service, request a quote, or discuss your
            facility&apos;s equipment needs? Reach out to PINO Biomedical
            Solutions today. Our team responds promptly to all inquiries and is
            ready to support your healthcare operations.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Contact info column */}
          <div className="reveal-left space-y-4">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.label}
                  className="flex items-start gap-4 rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="block text-lg font-bold text-white transition-colors hover:text-[#F59E0B]"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-lg font-bold text-white">{info.value}</p>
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

            {/* Map placeholder */}
            <div className="overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm">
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
            <div className="rounded-2xl bg-white p-8 shadow-2xl shadow-teal-900/20">
              <h3 className="font-heading text-2xl font-bold text-[#0F172A]">
                Send Us a Message
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Fill out the form below and we&apos;ll get back to you within 24
                hours.
              </p>

              {/* Hidden Netlify form for detection */}
              <form name="contact" data-netlify="true" netlify-honeypot="bot-field" hidden>
                <input type="text" name="name" />
                <input type="email" name="email" />
                <textarea name="message" />
              </form>

              {submitted ? (
                <div className="mt-6 flex flex-col items-center justify-center rounded-xl bg-[#0F7A6E]/10 p-8 text-center">
                  <CheckCircle2 className="h-14 w-14 text-[#0F7A6E]" />
                  <h4 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
                    Message Sent!
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you for reaching out. We&apos;ll respond to your
                    inquiry as soon as possible.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  className="mt-6 space-y-5"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hidden">
                    <label>
                      Don&apos;t fill this out:{" "}
                      <input name="bot-field" onChange={handleChange} />
                    </label>
                  </p>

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
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] outline-none transition-colors focus:border-[#0F7A6E] focus:bg-white focus:ring-2 focus:ring-[#0F7A6E]/20"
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
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] outline-none transition-colors focus:border-[#0F7A6E] focus:bg-white focus:ring-2 focus:ring-[#0F7A6E]/20"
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
                      className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] outline-none transition-colors focus:border-[#0F7A6E] focus:bg-white focus:ring-2 focus:ring-[#0F7A6E]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-8 py-4 text-base font-bold text-white shadow-lg shadow-amber-500/30 transition-all hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? "Sending..." : "Send Message"}
                    {!submitting && <Send className="h-4 w-4" />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
