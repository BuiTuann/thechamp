"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Philosophy() {
  const { t } = useLanguage();

  return (
    <section className="bg-black px-6 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/images/philosophy.jpg"
              alt="Champ MMA training"
              fill
              className="object-cover grayscale"
              sizes="100vw"
            />

            <div className="absolute inset-0 bg-black/65" />
          </div>

          {/* Content */}
          <div className="relative px-6 py-14 sm:px-10 sm:py-16 lg:px-16">
            {/* Label */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-amber-500" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
                Champ MMA
              </span>
            </div>

            {/* Title */}
            <h2 className="text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              {t.philosophy.title}
            </h2>

            {/* Quote */}
            <blockquote className="mt-5 max-w-3xl text-2xl font-black uppercase leading-tight text-white sm:text-3xl lg:text-4xl">
              <span className="text-amber-500">“</span>
              {t.philosophy.quote}
              <span className="text-amber-500">”</span>
            </blockquote>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm leading-6 text-zinc-300 sm:text-base">
              {t.philosophy.description}
            </p>
          </div>

          {/* Gold accent */}
          <div className="absolute bottom-0 left-0 h-1 w-20 bg-amber-500" />
        </div>
      </div>
    </section>
  );
}