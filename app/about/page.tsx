"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <main className="bg-black text-white">
      {/* ==================== HERO ==================== */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden">
        <Image
          src="/about.jpg"
          alt="Champ MMA"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 lg:px-12 lg:pb-20">
          <div className="max-w-5xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
                {t.about.hero.label}
              </span>
            </div>

            <h1 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
              {t.about.hero.title}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              {t.about.hero.description}
            </p>
          </div>
        </div>
      </section>

      {/* ==================== HISTORY ==================== */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Image */}
            <div className="group relative">
              <div className="absolute -bottom-3 -right-3 h-full w-full border border-amber-500/30" />

              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                <Image
                  src="/history.jpg"
                  alt="Champ MMA history"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-amber-500" />

                <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
                  {t.about.history.label}
                </span>
              </div>

              <h2 className="text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
                {t.about.history.title}
              </h2>

              <div className="mt-6 h-px w-16 bg-amber-500" />

              <p className="mt-7 text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                {t.about.history.description}
              </p>

              <p className="mt-5 text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                {t.about.history.descriptionTwo}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MISSION ==================== */}
      <section className="border-y border-zinc-900 bg-zinc-950/40 px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-5xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
                {t.about.mission.label}
              </span>
            </div>

            <h2 className="max-w-4xl text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {t.about.mission.title}
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <p className="text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                {t.about.mission.description}
              </p>

              <p className="text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                {t.about.mission.descriptionTwo}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FIGHTERS ==================== */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-14 max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
                {t.about.fighters.label}
              </span>
            </div>

            <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
              {t.about.fighters.title}
            </h2>

            <p className="mt-6 text-base leading-7 text-zinc-400 sm:text-lg">
              {t.about.fighters.description}
            </p>
          </div>

          {/* Fighter Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.fighters.fighters.map((fighter, index) => (
              <article
                key={fighter.name}
                className="group relative overflow-hidden bg-zinc-900"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={fighter.image}
                    alt={fighter.name}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  {/* Dark gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  {/* Fighter Number */}
                  <span className="absolute left-5 top-5 text-sm font-black tracking-[0.2em] text-amber-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Fighter Info */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
                      {fighter.role}
                    </p>

                    <h3 className="text-2xl font-black uppercase leading-none tracking-tight sm:text-3xl">
                      {fighter.name}
                    </h3>

                    <div className="mt-4 h-px w-8 bg-amber-500 transition-all duration-300 group-hover:w-16" />

                    <p className="mt-4 max-h-0 overflow-hidden text-sm leading-6 text-zinc-300 opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                      {fighter.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CLOSING CTA ==================== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/footer.jpg"
            alt="Champ MMA training"
            fill
            className="object-cover"
            sizes="100vw"
          />

          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 text-center sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
                Champ MMA
              </span>

              <span className="h-px w-10 bg-amber-500" />
            </div>

            <h2 className="text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              {t.about.closing.title}
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              {t.about.closing.description}
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex bg-amber-500 px-8 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors duration-300 hover:bg-amber-400"
            >
              {t.about.closing.button}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}