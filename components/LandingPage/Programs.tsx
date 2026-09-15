"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const programs = [
  {
    number: "01",
    title: "MMA",
    description:
      "Learn the fundamentals of mixed martial arts and build a complete fighting skill set.",
    image: "/mma.jpg",
  },
  {
    number: "02",
    title: "MMA ADVANCED",
    description:
      "Take your MMA to the next level with advanced techniques, strategy, and fight preparation.",
    image: "/mma-advanced.jpg",
  },
  {
    number: "03",
    title: "GRAPPLING",
    description:
      "Develop your takedowns, control, submissions, and ground fighting ability.",
    image: "/grappling.jpg",
  },
  {
    number: "04",
    title: "STRIKING / MUAY THAI",
    description:
      "Build powerful and technical striking through boxing, kicks, elbows, knees, and movement.",
    image: "/muaythai.jpg",
  },
  {
    number: "05",
    title: "1:1 TRAINING",
    description:
      "Get personalized coaching and focused training designed around your individual goals, skill level, and progress.",
    image: "/1-1.jpg",
  },
];

export default function Program() {
  return (
    <section className="bg-black px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
                Champ MMA
              </span>
            </div>

            <h2 className="text-5xl font-black uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
              Our Programs
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-zinc-500 sm:text-base">
            Whether you're stepping into the gym for the first time or
            preparing for competition, we have a program built for you.
          </p>
        </div>

        {/* Programs */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {programs.map((program) => (
            <article
              key={program.number}
              className="group relative overflow-hidden bg-zinc-900"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                {/* Number */}
                <span className="absolute left-5 top-5 text-sm font-black tracking-widest text-amber-500">
                  {program.number}
                </span>

                {/* Arrow */}
                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-black">
                  <ArrowUpRight size={18} />
                </div>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-2xl font-black uppercase leading-none tracking-tight text-white">
                    {program.title}
                  </h3>

                  <div className="mt-4 h-px w-8 bg-amber-500 transition-all duration-300 group-hover:w-16" />

                  <p className="mt-4 max-h-0 overflow-hidden text-sm leading-6 text-zinc-300 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                    {program.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}