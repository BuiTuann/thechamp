"use client";

import { Check, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
export default function Pricing() {
  const { t } = useLanguage();

  const plans = [
    t.pricing.plans.monthly,
    t.pricing.plans.threeMonths,
    t.pricing.plans.sixMonths,
    t.pricing.plans.yearly,
  ];

  return (
    <main className="bg-black text-white">
      {/* ==================== HERO ==================== */}
<section className="relative min-h-[70vh] overflow-hidden border-b border-zinc-900">
  {/* Background Image */}
  <Image
    src="/footer.jpg"
    alt="Champ MMA training"
    fill
    priority
    className="object-cover grayscale"
    sizes="100vw"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/65" />

  {/* Gradient */}
  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/50" />

  {/* Content */}
  <div className="relative z-10 flex min-h-[70vh] items-end px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">
    <div className="mx-auto w-full max-w-7xl">
      <div className="max-w-4xl">
        {/* Label */}
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-10 bg-amber-500" />

          <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
            {t.pricing.hero.label}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-8xl">
          {t.pricing.hero.title}
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
          {t.pricing.hero.description}
        </p>
      </div>
    </div>
  </div>
</section>

      {/* ==================== MEMBERSHIP PLANS ==================== */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-14 max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
                {t.pricing.plans.label}
              </span>
            </div>

            <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
              {t.pricing.plans.title}
            </h2>

            <p className="mt-6 text-base leading-7 text-zinc-400 sm:text-lg">
              {t.pricing.plans.description}
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan, index) => {
              const featured = index === 2;

              return (
                <article
                  key={plan.name}
                  className={`relative flex flex-col border p-6 transition-all duration-300 sm:p-7 ${
                    featured
                      ? "border-amber-500 bg-zinc-950"
                      : "border-zinc-800 bg-zinc-950/50 hover:border-zinc-700"
                  }`}
                >
                  {/* Featured Label */}
                  {featured && (
                    <div className="absolute right-0 top-0 bg-amber-500 px-4 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-black">
                      Popular
                    </div>
                  )}

                  {/* Number */}
                  <span className="text-xs font-black tracking-[0.2em] text-amber-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Plan Name */}
                  <h3 className="mt-6 text-2xl font-black uppercase tracking-tight">
                    {plan.name}
                  </h3>

                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.15em] text-zinc-600">
                    {plan.duration}
                  </p>

                  {/* Price */}
                  <div className="mt-8">
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-black tracking-tight sm:text-5xl">
                        {plan.price}
                      </span>

                      <span className="mb-1 text-xs font-bold uppercase text-zinc-500">
                        {plan.unit}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-6 min-h-[84px] text-sm leading-6 text-zinc-400">
                    {plan.description}
                  </p>

                  {/* Divider */}
                  <div className="my-6 h-px bg-zinc-800" />

                  {/* Features */}
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-amber-500"
                        />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <a
                    href="/contact"
                    className={`mt-auto flex items-center justify-between px-5 py-4 text-xs font-black uppercase tracking-[0.15em] transition-all duration-300 ${
                      featured
                        ? "mt-8 bg-amber-500 text-black hover:bg-amber-400"
                        : "mt-8 border border-zinc-700 text-white hover:border-amber-500 hover:text-amber-500"
                    }`}
                  >
                    <span>{plan.button}</span>

                    <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

     {/* ==================== 1:1 TRAINING ==================== */}
<section className="border-y border-zinc-900 bg-zinc-950/40 px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
  <div className="mx-auto max-w-7xl">
    <div className="grid items-stretch gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      
      {/* Image */}
      <div className="group relative min-h-[400px] overflow-hidden sm:min-h-[500px]">
        {/* Gold offset frame */}
        <div className="absolute -bottom-3 -left-3 h-full w-full border border-amber-500/30" />

        <div className="relative h-full min-h-[400px] overflow-hidden bg-zinc-900 sm:min-h-[500px]">
          <Image
            src="/1-1.jpg"
            alt="Champ MMA 1:1 personal training"
            fill
            className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Label */}
          <div className="absolute bottom-6 left-6">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-amber-500">
              Champ MMA
            </span>

            <p className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl">
              1:1 Training
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-center">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-10 bg-amber-500" />

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
            {t.pricing.personalTraining.label}
          </span>
        </div>

        <h2 className="text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {t.pricing.personalTraining.title}
        </h2>

        <div className="mt-6 h-px w-16 bg-amber-500" />

        <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
          {t.pricing.personalTraining.description}
        </p>

        {/* Features */}
        <div className="mt-8 space-y-2">
          {t.pricing.personalTraining.features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3 border border-zinc-800 bg-black/40 px-4 py-3"
            >
              <Check
                size={16}
                className="shrink-0 text-amber-500"
              />

              <span className="text-sm text-zinc-300">
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="mt-8 flex flex-col gap-5 border-t border-zinc-800 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
              {t.pricing.personalTraining.unit}
            </p>

            <p className="mt-2 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              {t.pricing.personalTraining.price}
            </p>
          </div>

          <a
            href="/contact"
            className="group flex items-center justify-between gap-8 bg-amber-500 px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-black transition-colors hover:bg-amber-400"
          >
            <span>{t.pricing.personalTraining.button}</span>

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* ==================== FAQ ==================== */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-12">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
                {t.pricing.faq.label}
              </span>
            </div>

            <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
              {t.pricing.faq.title}
            </h2>
          </div>

          {/* Questions */}
          <div className="border-t border-zinc-800">
            {t.pricing.faq.items.map((item, index) => (
              <details
                key={item.question}
                className="group border-b border-zinc-800"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6">
                  <div className="flex items-start gap-5">
                    <span className="text-xs font-black tracking-[0.2em] text-amber-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-base font-bold text-white sm:text-lg">
                      {item.question}
                    </span>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-zinc-700 text-zinc-400 transition-all duration-300 group-open:rotate-45 group-open:border-amber-500 group-open:text-amber-500">
                    <span className="text-xl font-light leading-none">
                      +
                    </span>
                  </span>
                </summary>

                <div className="pb-6 pl-10 pr-12">
                  <p className="max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="border-t border-zinc-900 px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-amber-500" />

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
              Champ MMA
            </span>

            <span className="h-px w-10 bg-amber-500" />
          </div>

          <h2 className="text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            {t.pricing.cta.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            {t.pricing.cta.description}
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 bg-amber-500 px-8 py-4 text-sm font-black uppercase tracking-[0.15em] text-black transition-colors duration-300 hover:bg-amber-400"
          >
            {t.pricing.cta.button}

            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}