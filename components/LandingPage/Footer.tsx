"use client";

import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black">
      {/* CTA */}
      <section className="relative h-[450px] overflow-hidden sm:h-[500px]">
        <Image
          src="/footer.jpg"
          alt="Champ MMA training"
          fill
          className="object-cover"
          sizes="100vw"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

        {/* CTA Content */}
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-amber-500">
              Champ MMA
            </p>

            <h2 className="text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-6xl">
              Ready to Start?
            </h2>

            <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-zinc-300 sm:text-base">
              Step into the gym and start building yourself today.
            </p>

            <a
              href="contact"
              className="mt-8 inline-flex items-center bg-amber-500 px-7 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors duration-300 hover:bg-amber-400"
            >
              Start Training
            </a>
          </div>
        </div>

        {/* Gold accent */}
        <div className="absolute bottom-0 left-0 h-1 w-24 bg-amber-500" />
      </section>

      {/* Footer Content */}
      <section
        id="contact"
        className="border-t border-zinc-800 px-6 py-16 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_0.6fr_0.7fr_1.5fr]">
          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              Contact
            </h3>

            <div className="mt-6 space-y-5">
              {/* Phone */}
              <a
                href="tel:+84123456789"
                className="flex items-start gap-4 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-amber-500"
                />

                <span>+84 123 456 789</span>
              </a>

              {/* Email */}
              <a
                href="mailto:info@champmma.com"
                className="flex items-start gap-4 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-amber-500"
                />

                <span>info@champmma.com</span>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4 text-sm text-zinc-400">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-amber-500"
                />

                <span>
                  Your gym address
                  <br />
                  Hanoi, Vietnam
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              Navigation
            </h3>

            <nav className="mt-6 flex flex-col gap-4">
              <a
                href="#home"
                className="text-sm text-zinc-400 transition-colors hover:text-white"
              >
                Home
              </a>

              <a
                href="#classes"
                className="text-sm text-zinc-400 transition-colors hover:text-white"
              >
                Classes
              </a>

              <a
                href="#features"
                className="text-sm text-zinc-400 transition-colors hover:text-white"
              >
                Features
              </a>

              <a
                href="#about"
                className="text-sm text-zinc-400 transition-colors hover:text-white"
              >
                About Us
              </a>
            </nav>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              Follow Us
            </h3>

            <div className="mt-6 space-y-4">
              {/* Instagram */}
              <a
                href="#"
                className="flex items-center gap-4 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <span className="flex h-5 w-5 items-center justify-center text-xs font-black text-zinc-300">
                  I
                </span>

                <span>Instagram</span>
              </a>

              {/* Facebook */}
              <a
                href="#"
                className="flex items-center gap-4 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <span className="flex h-5 w-5 items-center justify-center text-xs font-black text-zinc-300">
                  F
                </span>

                <span>Facebook</span>
              </a>

              {/* YouTube */}
              <a
                href="#"
                className="flex items-center gap-4 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <span className="flex h-5 w-5 items-center justify-center text-xs font-black text-zinc-300">
                  Y
                </span>

                <span>YouTube</span>
              </a>

              {/* Email */}
              <a
                href="mailto:info@champmma.com"
                className="flex items-center gap-4 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <Mail size={18} />

                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Google Map */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
              Find Us
            </h3>

            <div className="h-64 overflow-hidden border border-zinc-800 bg-zinc-900">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.5461702141524!2d105.80482987503204!3d21.050837380604005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab002b730835%3A0x88c7215ddf502dbf!2sThe%20Champ%20MMA!5e0!3m2!1sen!2s!4v1789441748741!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-900 px-6 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-zinc-600 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Champ MMA. All rights reserved.
          </span>

          <span className="uppercase tracking-[0.2em]">
            Train. Fight. Evolve.
          </span>
        </div>
      </div>
    </footer>
  );
}