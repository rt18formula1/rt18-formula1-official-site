"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Language, TranslationKey } from "@/lib/i18n";
import {
  LANGUAGE_TAG,
  counterpartPath,
  detectLanguage,
  hasLocalizedVersion,
  isLanguage,
  languageFromPathname,
  localizedPath,
  pathInLanguage,
  translations,
} from "@/lib/i18n";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
  /** Prefix an internal href with the active language prefix when a localized version exists. */
  localize: (href: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "rt18_language";
/** Set after the first visit so the browser-language redirect runs only once. */
const AUTO_CHECKED_KEY = "rt18_language_auto_checked";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  // Prefixed URLs (/en, /zh, ...) always use that language, including the
  // first paint; unprefixed localized URLs are the Japanese version.
  const [language, setLanguageState] = useState<Language>(
    () => languageFromPathname(pathname) ?? "ja"
  );
  const autoCheckedRef = useRef(false);

  // First visit only: when landing on the Japanese top page ("/") with no
  // stored preference and a supported browser language, go to that
  // language's top page. Client-side only, never on deep links, and never
  // after a manual choice (which is stored). Canonical/hreflang are
  // untouched, so crawlers keep seeing the Japanese top page at "/".
  useEffect(() => {
    if (autoCheckedRef.current) return;
    autoCheckedRef.current = true;
    try {
      if (window.localStorage.getItem(AUTO_CHECKED_KEY)) return;
      window.localStorage.setItem(AUTO_CHECKED_KEY, "1");
      if (pathname !== "/") return;
      if (window.localStorage.getItem(STORAGE_KEY)) return;
      const detected = detectLanguage(
        window.navigator.languages?.length
          ? window.navigator.languages
          : [window.navigator.language]
      );
      if (detected && detected !== "ja") {
        router.replace(pathInLanguage("/", detected));
      }
    } catch {
      // Storage unavailable (private mode etc.): stay on the Japanese top.
    }
    // Runs once on mount; pathname is the landing path by design.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the UI language in sync with the URL: a language prefix forces
  // that language, an unprefixed localized path is Japanese, and only
  // paths without a localized version fall back to the stored preference
  // (default Japanese). The admin area always stays Japanese.
  useEffect(() => {
    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      setLanguageState("ja");
      return;
    }
    const pathLanguage = languageFromPathname(pathname);
    if (pathLanguage) {
      setLanguageState(pathLanguage);
      return;
    }
    if (hasLocalizedVersion(pathname)) {
      setLanguageState("ja");
      return;
    }
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isLanguage(stored)) {
        setLanguageState(stored);
      }
    } catch {
      // Keep the current language when storage is unavailable.
    }
  }, [pathname]);

  const setLanguage = useCallback(
    (next: Language) => {
      setLanguageState(next);
      try {
        // A manual choice is remembered and disables the automatic
        // browser-language redirect from then on.
        window.localStorage.setItem(STORAGE_KEY, next);
        window.localStorage.setItem(AUTO_CHECKED_KEY, "1");
      } catch {
        // Storage unavailable: the choice still applies to this visit.
      }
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
