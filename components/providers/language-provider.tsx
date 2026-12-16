"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Language, TranslationKey } from "@/lib/i18n";
import { LANGUAGE_TAG, counterpartPath, languageFromPathname, localizedPath, translations } from "@/lib/i18n";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
  /** Prefix an internal href with /en, /zh, /es, /fr, /de, /it, /pt, /nl, /ko, /ar, /ru, /tr, /pl, /sv, /da, /fi, /no, /hu, /ro, /sk, /bg, /hr, /sl, /lt or /lv when that language is active and a localized version exists. */
  localize: (href: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "rt18_language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  // /en, /zh, /es, /fr, /de, /it, /pt, /nl, /ko, /ar, /ru, /tr, /pl, /sv, /da, /fi, /no, /hu, /ro, /sk, /bg, /hr, /sl, /lt and /lv URLs always use that language, including the first paint.
  const [language, setLanguageState] = useState<Language>(
    () => languageFromPathname(pathname) ?? "ja"
  );

  // Keep the UI language in sync with the URL: /en/*, /zh/*, /es/*, /fr/*, /de/*, /it/*, /pt/*, /nl/*, /ko/*, /ar/*, /ru/*, /tr/*, /pl/*, /sv/*, /da/*, /fi/*, /no/*, /hu/*, /ro/*, /sk/*, /bg/*, /hr/*, /sl/*, /lt/* and /lv/* force that
  // language, other paths fall back to the stored preference (default Japanese).
  useEffect(() => {
    const pathLanguage = languageFromPathname(pathname);
    if (pathLanguage) {
      setLanguageState(pathLanguage);
      return;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "ja" || stored === "zh" || stored === "es" || stored === "fr" || stored === "de" || stored === "it" || stored === "pt" || stored === "nl" || stored === "ko" || stored === "ar" || stored === "ru" || stored === "tr" || stored === "pl" || stored === "sv" || stored === "da" || stored === "fi" || stored === "no" || stored === "hu" || stored === "ro" || stored === "sk" || stored === "bg" || stored === "hr" || stored === "sl" || stored === "lt" || stored === "lv") {
      setLanguageState(stored);
    }
  }, [pathname]);

  const setLanguage = useCallback(
    (next: Language) => {
      setLanguageState(next);
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = LANGUAGE_TAG[next];
      document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
      // Navigate to the counterpart URL when one exists so the language
      // is reflected in the address (and shareable / indexable).
      const target = counterpartPath(pathname, next);
      if (target && target !== pathname) {
        router.push(target);
      }
    },
    [pathname, router]
  );

  useEffect(() => {
    document.documentElement.lang = LANGUAGE_TAG[language];
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      language,
      setLanguage,
      t: (key) => translations[language][key],
      localize: (href) => localizedPath(href, language),
    };
  }, [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
