"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Language, TranslationKey } from "@/lib/i18n";
import { counterpartPath, isEnglishPath, localizedPath, translations } from "@/lib/i18n";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
  /** Prefix an internal href with /en when English is active and an English version exists. */
  localize: (href: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "rt18_language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  // /en URLs are always English, including the server-rendered first paint.
  const [language, setLanguageState] = useState<Language>(() =>
    isEnglishPath(pathname) ? "en" : "ja"
  );

  // Keep the UI language in sync with the URL: /en/* forces English,
  // other paths fall back to the stored preference (default Japanese).
  useEffect(() => {
    if (isEnglishPath(pathname)) {
      setLanguageState("en");
      return;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "ja") {
      setLanguageState(stored);
    }
  }, [pathname]);

  const setLanguage = useCallback(
    (next: Language) => {
      setLanguageState(next);
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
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
    document.documentElement.lang = language;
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
