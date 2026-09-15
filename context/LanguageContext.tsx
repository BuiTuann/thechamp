"use client";

import { createContext, useContext, useState } from "react";
import { en } from "@/messages/en";
import { vi } from "@/messages/vi";

type Language = "en" | "vi";

const translations = {
  en,
  vi,
};

type LanguageContextType = {
  language: Language;
  toggleLanguage: () => void;
  t: typeof en;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<Language>("en");

  const toggleLanguage = () => {
    setLanguage((current) => (current === "en" ? "vi" : "en"));
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}