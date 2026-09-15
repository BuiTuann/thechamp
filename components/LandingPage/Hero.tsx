"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-black">
      {/* Background Image */}
      <Image
        src="/footer.jpg"
        alt="Champ MMA training"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />

      {/* Amber ambient glow */}
      <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-5xl">

          {/* Main heading */}
        <h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
        {t.hero.title}
        </h1>

          {/* Bottom content */}
          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
              {t.hero.description}
            </p>

            <a
              href="/contact"
              className="group inline-flex w-fit items-center gap-4 bg-amber-500 px-7 py-4 text-sm font-black uppercase tracking-wider text-black transition-all duration-300 hover:bg-amber-400"
            >
              {t.hero.button}

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom edge */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
    </section>
  );
}