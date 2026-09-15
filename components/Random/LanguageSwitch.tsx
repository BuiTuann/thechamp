"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitch() {
  const { language, toggleLanguage } = useLanguage();

  const isEnglish = language === "en";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={`Change language to ${isEnglish ? "Vietnamese" : "English"}`}
      className="group flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 transition-all duration-200 hover:border-amber-500/50 hover:bg-slate-700"
    >
      {/* Language label */}
      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 group-hover:text-slate-50">
        Language
      </span>

      {/* Divider */}
      <span className="h-4 w-px bg-slate-700" />

      {/* Flag */}
      <span className="text-base leading-none">
        {isEnglish ? "🇬🇧" : "🇻🇳"}
      </span>

      {/* Current language */}
      <span className="text-sm font-extrabold uppercase tracking-wide text-slate-50">
        {isEnglish ? "EN" : "VI"}
      </span>

      {/* Switch indicator */}
      <span className="text-xs text-slate-400 transition-colors group-hover:text-amber-500">
        ↔
      </span>
    </button>
  );
}