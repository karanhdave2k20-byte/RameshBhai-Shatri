"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Locale } from "@/types";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: <T>(localized: Record<Locale, T>) => T;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "rameshbhai_shastri_locale";
const COOKIE_KEY = "rbs_locale";

function isValidLocale(val: string | null | undefined): val is Locale {
  return val === "en" || val === "gu" || val === "hi";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlLang = urlParams.get("lang");
      if (isValidLocale(urlLang)) {
        setLocaleState(urlLang);
        window.localStorage.setItem(STORAGE_KEY, urlLang);
        document.cookie = `${COOKIE_KEY}=${urlLang}; path=/; max-age=31536000; SameSite=Lax`;
        document.documentElement.lang = urlLang;
        return;
      }

      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLocale(saved)) {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = "en";
      }
    } catch {
      document.documentElement.lang = "en";
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `${COOKIE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = next;
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const t = useCallback(
    <T,>(localized: Record<Locale, T>): T => {
      return localized[locale] ?? localized.en;
    },
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
