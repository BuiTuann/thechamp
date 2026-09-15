"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitch from "@/components/Random/LanguageSwitch";

export default function Header() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/classes", label: t.nav.classes },
    { href: "/pricing", label: t.nav.pricing },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-black/80 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:px-5">
        {/* Top Row */}
        <div className="flex items-center justify-between">
          {/* ==================== LOGO ==================== */}
          <a
            href="/"
            onClick={() => setIsOpen(false)}
            className="group relative flex items-center"
          >
            <div className="relative">
              {/* Main Wordmark */}
              <div className="flex items-baseline leading-none">
                <span className="text-2xl font-[1000] uppercase tracking-[-0.08em] text-white transition-colors duration-300 group-hover:text-amber-500 sm:text-[26px]">
                  TheChamp
                </span>

       
              </div>

              {/* MMA Label */}
              <div className="mt-1 flex items-center gap-2">
                <span className="h-px w-5 bg-amber-500 transition-all duration-300 group-hover:w-8" />

                <span className="text-[8px] font-bold uppercase tracking-[0.35em] text-zinc-500">
                  Mixed Martial Arts
                </span>
              </div>
            </div>
          </a>

          {/* ==================== DESKTOP NAV ==================== */}
          <div className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative rounded-xl px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.12em] text-zinc-300 transition-all duration-300 hover:bg-white/5 hover:text-white"
              >
                {item.label}

                {/* Underline */}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-amber-500 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          {/* ==================== ACTIONS ==================== */}
          <div className="flex items-center gap-2">
            <LanguageSwitch />

            {/* Mobile Menu */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition-all duration-300 hover:border-amber-500/40 hover:text-amber-500 md:hidden"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <span className="text-lg font-light text-amber-500">
                  ×
                </span>
              ) : (
                <div className="flex flex-col gap-1.5">
                  <span className="h-px w-4 bg-current" />
                  <span className="h-px w-4 bg-current" />
                  <span className="h-px w-4 bg-current" />
                </div>
              )}
            </button>
          </div>
        </div>

        {/* ==================== MOBILE NAV ==================== */}
        {isOpen && (
          <div className="mt-4 border-t border-white/10 pt-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navigation.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-zinc-300 transition-all duration-300 hover:bg-white/5 hover:text-white"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-amber-500/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span>{item.label}</span>
                  </div>

                  <span className="translate-x-[-4px] text-amber-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}