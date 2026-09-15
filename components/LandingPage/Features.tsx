"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Feature() {
  const { t } = useLanguage();

  const features = [
    {
      number: "01",
      image: "/main1.jpg",
      title: t.whyUs.reasons.bestGym.title,
      description: t.whyUs.reasons.bestGym.description,
    },
    {
      number: "02",
      image: "/main2.jpg",
      title: t.whyUs.reasons.expertCoaches.title,
      description: t.whyUs.reasons.expertCoaches.description,
    },
    {
      number: "03",
      image: "/main3.jpg",
      title: t.whyUs.reasons.realCommunity.title,
      description: t.whyUs.reasons.realCommunity.description,
    },
    {
      number: "04",
      image: "/main4.jpg",
      title: t.whyUs.reasons.provenTraining.title,
      description: t.whyUs.reasons.provenTraining.description,
    },
  ];

  return (
    <section className="bg-black px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-20 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-amber-500" />

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
              Champ MMA
            </span>
          </div>

          <h2 className="text-4xl font-black uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.whyUs.title}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            {t.whyUs.description}
          </p>
        </div>

        {/* Features */}
        <div className="space-y-24 lg:space-y-32">
          {features.map((feature, index) => {
            const reversed = index % 2 !== 0;

            return (
              <div
                key={feature.number}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
                  reversed ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <div className="group relative">
                  <div
                    className={`absolute -bottom-3 h-full w-full border border-amber-500/30 ${
                      reversed ? "-left-3" : "-right-3"
                    }`}
                  />

                  <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                    <span className="absolute bottom-5 left-6 text-6xl font-black tracking-tighter text-white/20">
                      {feature.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="relative">
                  <span className="text-sm font-black tracking-[0.2em] text-amber-500">
                    {feature.number}
                  </span>

                  <h3 className="mt-4 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {feature.title}
                  </h3>

                  <div className="mt-6 h-px w-16 bg-amber-500" />

                  <p className="mt-6 max-w-lg text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                    {feature.description}
                  </p>

                  <div className="mt-10 flex items-center gap-3">
                    <div className="h-1 w-1 rounded-full bg-amber-500" />
                    <div className="h-px w-12 bg-zinc-800" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-600">
                      Champ MMA
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ==================== CTA ==================== */}
        <div className="mt-24 lg:mt-32">
          <div className="relative overflow-hidden border border-zinc-800 bg-zinc-950 px-6 py-10 sm:px-10 sm:py-12">
            {/* Accent */}
            <div className="absolute left-0 top-0 h-full w-1 bg-amber-500" />

            <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
              {/* Text */}
              <div className="max-w-2xl">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-amber-500">
                    Champ MMA
                  </span>

                  <span className="h-px w-8 bg-zinc-700" />
                </div>

                <h3 className="text-2xl font-black uppercase tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Ready to start training?
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
                  Step into the gym, put in the work, and start becoming
                  stronger every day.
                </p>
              </div>

              {/* Button */}
              <a
                href="/contact"
                className="group inline-flex shrink-0 items-center justify-between gap-8 bg-amber-500 px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-black transition-all duration-300 hover:bg-amber-400 sm:min-w-[190px]"
              >
                <span>Start Training</span>

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}