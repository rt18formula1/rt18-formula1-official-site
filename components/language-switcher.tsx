"use client";

import { useLanguage } from "@/components/providers/language-provider";
import type { Language } from "@/lib/i18n";

const OPTIONS: { language: Language; label: string }[] = [
  { language: "ja", label: "JA" },
  { language: "en", label: "EN" },
  { language: "zh", label: "中文" },
  { language: "es", label: "ES" },
  { language: "fr", label: "FR" },
  { language: "de", label: "DE" },
  { language: "it", label: "IT" },
  { language: "pt", label: "PT" },
  { language: "nl", label: "NL" },
  { language: "ko", label: "KO" },
  { language: "ar", label: "AR" },
  { language: "ru", label: "RU" },
  { language: "tr", label: "TR" },
  { language: "pl", label: "PL" },
  { language: "sv", label: "SV" },
  { language: "da", label: "DA" },
  { language: "fi", label: "FI" },
  { language: "no", label: "NO" },
  { language: "hu", label: "HU" },
  { language: "ro", label: "RO" },
  { language: "sk", label: "SK" },
  { language: "bg", label: "BG" },
  { language: "hr", label: "HR" },
  { language: "sl", label: "SL" },
  { language: "lt", label: "LT" },
  { language: "lv", label: "LV" },
];

/** Segmented Japanese / English / Simplified Chinese / Spanish / French / German / Italian / Portuguese / Dutch / Korean / Arabic / Russian / Turkish / Polish / Swedish / Danish / Finnish / Norwegian / Hungarian / Romanian / Slovak / Bulgarian / Croatian / Slovenian / Lithuanian / Latvian language switcher. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  return (
    <div
      className={`inline-flex items-center border border-black/15 rounded-full p-0.5 ${className}`}
      role="group"
      aria-label="Language / 言語 / 语言 / Idioma / Langue / Sprache / Lingua / Idioma / Taal / 한국어 / العربية / Русский / Türkçe / Polski / Svenska / Dansk / Suomi / Norsk / Magyar / Română / Slovenčina / Български / Hrvatski / Slovenščina / Lietuvių / Latviešu"
    >
      {OPTIONS.map((option) => (
        <button
          key={option.language}
          type="button"
          onClick={() => setLanguage(option.language)}
          aria-pressed={language === option.language}
          className={`text-[10px] font-black uppercase tracking-widest rtl:tracking-normal rounded-full px-2.5 py-1 transition-all ${
            language === option.language
              ? "bg-black text-white"
              : "text-gray-500 hover:text-black"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
