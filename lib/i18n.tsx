"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { en } from "@/lib/translations/en";
import { ne } from "@/lib/translations/ne";

export type Language = "en" | "ne";
export type TranslationKey = keyof typeof en;

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
  formatNumber: (num: number) => string;
  formatDate: (date: Date | string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const translations: Record<Language, typeof en> = {
  en,
  ne,
};

function detectBrowserLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const stored = localStorage.getItem("cybershield-language");
  if (stored === "en" || stored === "ne") return stored;
  const cookieLanguage = document.cookie
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith("cybershield-language="))
    ?.split("=")[1];
  if (cookieLanguage === "en" || cookieLanguage === "ne") return cookieLanguage;
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith("ne") || browserLang.startsWith("np")) return "ne";
  return "en";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const detected = detectBrowserLanguage();
    setLanguageState(detected);
    document.documentElement.lang = detected;
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("cybershield-language", lang);
    document.cookie = `cybershield-language=${lang}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = lang;
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || en[key] || key;
  };

  const formatNumber = (num: number): string => {
    if (language === "ne") {
      const nepaliDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
      return num.toString().replace(/\d/g, (d) => nepaliDigits[parseInt(d)]);
    }
    return num.toLocaleString("en-US");
  };

  const formatDate = (date: Date | string): string => {
    const d = new Date(date);
    if (language === "ne") {
      // Use Nepali locale formatting
      return d.toLocaleDateString("ne-NP", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, formatNumber, formatDate }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}