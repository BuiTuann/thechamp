"use client";

import { useState } from "react";
import { Clock, Users, ArrowUpRight, Flame } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Footer from "@/components/LandingPage/Footer";
interface ScheduleSlot {
  time: string;
  discipline: string;
  coach?: string;
  isAdvanced?: boolean;
}

export default function Classes() {
  const { t } = useLanguage();
  const [selectedDay, setSelectedDay] = useState<number>(0);

  // Time slots in chronological order
  const timeSlots = ["08:30", "10:30", "15:00", "18:00", "18:30", "19:00"];

  // Weekly matrix indexed by day code and time slot
  const scheduleMatrix: Record<string, Record<string, ScheduleSlot[]>> = {
    MON: {
      "08:30": [{ time: "08:30", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "10:30": [{ time: "10:30", discipline: "MMA", coach: "HLV Phạm Thanh Ngân" }],
      "15:00": [{ time: "15:00", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "18:00": [
        { time: "18:00", discipline: "MMA", coach: "HLV Phạm Thanh Ngân" },
        { time: "18:00", discipline: "Jiujitsu", coach: "HLV Đỗ Văn Vinh" },
      ],
      "18:30": [{ time: "18:30", discipline: "Striking", coach: "HLV Lý Văn Huỳnh" }],
      "19:00": [],
    },
    TUE: {
      "08:30": [{ time: "08:30", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "10:30": [
        { time: "10:30", discipline: "MMA", coach: "HLV Nghiêm Văn Ý" },
        { time: "10:30", discipline: "Lớp BJJ", coach: "HLV Dan Vinni" },
      ],
      "15:00": [{ time: "15:00", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "18:00": [
        { time: "18:00", discipline: "MMA", coach: "HLV Nghiêm Văn Ý" },
        { time: "18:00", discipline: "Grappling + Jiujitsu", coach: "HLV Như Quỳnh x Bạch Văn Nghĩa" },
      ],
      "18:30": [
        { time: "18:30", discipline: "MMA", coach: "HLV Quỳnh Hoa x Thanh Bình" },
        { time: "18:30", discipline: "Striking", coach: "HLV Trịnh Đức Khánh" },
      ],
      "19:00": [{ time: "19:00", discipline: "Muay Thai", coach: "HLV Võ Tiến Đạt x Âu Văn Hiển" }],
    },
    WED: {
      "08:30": [{ time: "08:30", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "10:30": [{ time: "10:30", discipline: "MMA", coach: "HLV Phạm Thanh Ngân" }],
      "15:00": [{ time: "15:00", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "18:00": [
        { time: "18:00", discipline: "MMA", coach: "HLV Phạm Thanh Ngân" },
        { time: "18:00", discipline: "Jiujitsu", coach: "HLV Đỗ Văn Vinh" },
      ],
      "18:30": [{ time: "18:30", discipline: "Striking", coach: "HLV Lý Văn Huỳnh" }],
      "19:00": [],
    },
    THUR: {
      "08:30": [{ time: "08:30", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "10:30": [
        { time: "10:30", discipline: "MMA", coach: "HLV Nghiêm Văn Ý" },
        { time: "10:30", discipline: "Lớp BJJ", coach: "HLV Dan Vinni" },
      ],
      "15:00": [{ time: "15:00", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "18:00": [
        { time: "18:00", discipline: "MMA", coach: "HLV Nghiêm Văn Ý" },
        { time: "18:00", discipline: "Grappling + Jiujitsu", coach: "HLV Như Quỳnh x Bạch Văn Nghĩa" },
      ],
      "18:30": [
        { time: "18:30", discipline: "MMA", coach: "HLV Quỳnh Hoa x Thanh Bình" },
        { time: "18:30", discipline: "Striking", coach: "HLV Trịnh Đức Khánh" },
      ],
      "19:00": [{ time: "19:00", discipline: "Muay Thai", coach: "HLV Võ Tiến Đạt x Âu Văn Hiển" }],
    },
    FRI: {
      "08:30": [{ time: "08:30", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "10:30": [{ time: "10:30", discipline: "MMA", coach: "HLV Phạm Thanh Ngân" }],
      "15:00": [{ time: "15:00", discipline: "Lớp Nâng Cao", isAdvanced: true }],
      "18:00": [
        { time: "18:00", discipline: "MMA", coach: "HLV Phạm Thanh Ngân" },
        { time: "18:00", discipline: "Jiujitsu", coach: "HLV Đỗ Văn Vinh" },
      ],
      "18:30": [{ time: "18:30", discipline: "Striking", coach: "HLV Lý Văn Huỳnh" }],
      "19:00": [],
    },
    SAT: {
      "08:30": [],
      "10:30": [
        { time: "10:30", discipline: "MMA", coach: "HLV Nghiêm Văn Ý" },
        { time: "10:30", discipline: "Lớp BJJ", coach: "HLV Dan Vinni" },
      ],
      "15:00": [],
      "18:00": [
        { time: "18:00", discipline: "MMA", coach: "HLV Nghiêm Văn Ý" },
        { time: "18:00", discipline: "Grappling + Jiujitsu", coach: "HLV Như Quỳnh x Bạch Văn Nghĩa" },
      ],
      "18:30": [
        { time: "18:30", discipline: "MMA", coach: "HLV Quỳnh Hoa x Thanh Bình" },
        { time: "18:30", discipline: "Striking", coach: "HLV Trịnh Đức Khánh" },
      ],
      "19:00": [{ time: "19:00", discipline: "Muay Thai", coach: "HLV Võ Tiến Đạt x Âu Văn Hiển" }],
    },
  };

  const days = [
    { label: "Monday", short: "MON" },
    { label: "Tuesday", short: "TUE" },
    { label: "Wednesday", short: "WED" },
    { label: "Thursday", short: "THUR" },
    { label: "Friday", short: "FRI" },
    { label: "Saturday", short: "SAT" },
  ];

  const currentDayKey = days[selectedDay].short;

  return (
    <section className="bg-black px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
                The Champ MMA
              </span>
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
              Class Schedule
            </h2>
          </div>
          <div className="flex items-center gap-2 border border-zinc-800 bg-zinc-950/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Các lớp kéo dài trong 60 phút
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="mb-10 grid grid-cols-3 gap-2 border-b border-zinc-900 pb-6 sm:grid-cols-6">
          {days.map((day, idx) => {
            const isActive = selectedDay === idx;
            return (
              <button
                key={day.short}
                onClick={() => setSelectedDay(idx)}
                className={`relative flex flex-col items-center justify-center p-4 transition-all duration-300 ${
                  isActive
                    ? "border-amber-500 bg-zinc-900 text-white"
                    : "border-zinc-900 bg-zinc-950 text-zinc-500 hover:border-zinc-800 hover:text-zinc-300"
                } border`}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500/80">
                  {day.label}
                </span>
                <span className="mt-1 text-lg font-black uppercase tracking-wider">
                  {day.short}
                </span>
                {isActive && (
                  <div className="absolute -bottom-[25px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-t border-amber-500 bg-zinc-900" />
                )}
              </button>
            );
          })}
        </div>

        {/* Chronological Timeline List */}
        <div className="space-y-4">
          {timeSlots.map((slotTime) => {
            const classesInSlot = scheduleMatrix[currentDayKey]?.[slotTime] || [];

            if (classesInSlot.length === 0) return null;

            return (
              <div
                key={slotTime}
                className="group flex flex-col gap-4 border border-zinc-900 bg-zinc-950/60 p-5 transition-colors duration-300 hover:border-zinc-800 lg:flex-row lg:items-center lg:gap-8 lg:p-6"
              >
                {/* Time Indicator Column */}
                <div className="flex shrink-0 items-center gap-3 lg:w-36 lg:flex-col lg:items-start lg:gap-1 lg:border-r lg:border-zinc-900 lg:pr-6">
                  <Clock size={16} className="text-amber-500" />
                  <span className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                    {slotTime}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    60 Min
                  </span>
                </div>

                {/* Class Slots Grid (Parallel classes during same time slot) */}
                <div className="grid flex-1 gap-4 sm:grid-cols-2">
                  {classesInSlot.map((item, idx) => (
                    <div
                      key={idx}
                      className={`relative flex flex-col justify-between border p-5 transition-all duration-300 ${
                        item.isAdvanced
                          ? "border-amber-500/40 bg-amber-500/[0.03]"
                          : "border-zinc-800/80 bg-black/40 hover:border-amber-500/40"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-black uppercase tracking-[0.15em] ${
                              item.isAdvanced ? "text-amber-500" : "text-white"
                            }`}
                          >
                            {item.discipline}
                          </span>

                          {item.isAdvanced ? (
                            <span className="flex items-center gap-1 border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-500">
                              <Flame size={12} />
                              Advanced
                            </span>
                          ) : (
                            <span className="border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                              All Levels
                            </span>
                          )}
                        </div>

                        {item.coach && (
                          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-zinc-400">
                            <Users size={14} className="shrink-0 text-amber-500/70" />
                            <span>{item.coach}</span>
                          </div>
                        )}
                      </div>

                      <a
                        href="/contact"
                        className="mt-5 flex items-center justify-between border-t border-zinc-900 pt-3 text-[11px] font-black uppercase tracking-[0.15em] text-zinc-500 transition-colors hover:text-amber-500"
                      >
                        <span>Reserve Spot</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </section>
  );
}