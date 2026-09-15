"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-black text-white">


      {/* ==================== CONTACT ==================== */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
            {/* ==================== FORM ==================== */}
            <div>
              <div className="mb-10">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-amber-500" />

                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
                    {t.contact.form.label}
                  </span>
                </div>

                <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                  {t.contact.form.title}
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
                  {t.contact.form.description}
                </p>
              </div>

              {submitted ? (
                <div className="border border-amber-500/40 bg-zinc-950 p-8 sm:p-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-black">
                    <Check size={22} strokeWidth={3} />
                  </div>

                  <h3 className="mt-6 text-2xl font-black uppercase">
                    {t.contact.form.success.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-400">
                    {t.contact.form.success.description}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-zinc-400"
                    >
                      {t.contact.form.name}
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder={t.contact.form.namePlaceholder}
                      className="w-full border border-zinc-800 bg-zinc-950 px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-700 focus:border-amber-500"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-zinc-400"
                    >
                      {t.contact.form.phone}
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder={t.contact.form.phonePlaceholder}
                      className="w-full border border-zinc-800 bg-zinc-950 px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-700 focus:border-amber-500"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-zinc-400"
                    >
                      {t.contact.form.email}
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder={t.contact.form.emailPlaceholder}
                      className="w-full border border-zinc-800 bg-zinc-950 px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-700 focus:border-amber-500"
                    />
                  </div>

                  {/* Program */}
                  <div>
                    <label
                      htmlFor="program"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-zinc-400"
                    >
                      {t.contact.form.program}
                    </label>

                    <select
                      id="program"
                      name="program"
                      defaultValue=""
                      className="w-full appearance-none border border-zinc-800 bg-zinc-950 px-4 py-4 text-sm text-white outline-none transition-colors focus:border-amber-500"
                    >
                      <option value="" disabled>
                        {t.contact.form.programPlaceholder}
                      </option>

                      <option value="mma">MMA</option>
                      <option value="mma-advanced">MMA Advanced</option>
                      <option value="grappling">Grappling</option>
                      <option value="striking">Striking / Muay Thai</option>
                      <option value="personal">
                        1:1 Training
                      </option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-zinc-400"
                    >
                      {t.contact.form.message}
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="w-full resize-none border border-zinc-800 bg-zinc-950 px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-700 focus:border-amber-500"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-between bg-amber-500 px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-black transition-colors duration-300 hover:bg-amber-400"
                  >
                    <span>{t.contact.form.button}</span>

                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>
                </form>
              )}
            </div>

            {/* ==================== INFO ==================== */}
            <div>
              <div className="mb-10">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-amber-500" />

                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
                    {t.contact.info.label}
                  </span>
                </div>

                <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                  {t.contact.info.title}
                </h2>
              </div>

              {/* Contact Details */}
              <div className="space-y-3">
                {/* Phone */}
                <a
                  href="tel:+84123456789"
                  className="group flex items-center gap-5 border border-zinc-800 bg-zinc-950 p-5 transition-colors hover:border-amber-500/50"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-amber-500 text-black">
                    <Phone size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">
                      {t.contact.info.phoneLabel}
                    </p>

                    <p className="mt-1 text-sm font-bold text-white transition-colors group-hover:text-amber-500">
                      +84 123 456 789
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:champmma@gmail.com"
                  className="group flex items-center gap-5 border border-zinc-800 bg-zinc-950 p-5 transition-colors hover:border-amber-500/50"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-amber-500 text-black">
                    <Mail size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">
                      {t.contact.info.emailLabel}
                    </p>

                    <p className="mt-1 text-sm font-bold text-white transition-colors group-hover:text-amber-500">
                      champmma@gmail.com
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-center gap-5 border border-zinc-800 bg-zinc-950 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-amber-500 text-black">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">
                      {t.contact.info.addressLabel}
                    </p>

                    <p className="mt-1 text-sm font-bold leading-6 text-white">
                      {t.contact.info.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* ==================== MAP ==================== */}
              <div className="mt-6 overflow-hidden border border-zinc-800 bg-zinc-950">
                <div className="relative h-[320px] w-full">
                  <iframe
                    src="https://www.google.com/maps?q=Hanoi,Vietnam&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Champ MMA Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BOTTOM CTA ==================== */}
      <section className="border-t border-zinc-900 px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-500">
            Champ MMA
          </span>

          <h2 className="mt-5 text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
            {t.contact.cta.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            {t.contact.cta.description}
          </p>

          <a
            href="tel:+84123456789"
            className="mt-8 inline-flex items-center gap-3 bg-amber-500 px-7 py-4 text-xs font-black uppercase tracking-[0.15em] text-black transition-colors hover:bg-amber-400"
          >
            <Phone size={16} />
            {t.contact.cta.button}
          </a>
        </div>
      </section>
    </main>
  );
}