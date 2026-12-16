import type { Metadata } from "next";
import type { Language } from "@/lib/i18n";

export const SITE_URL = "https://rt18-formula1.meteora-cs.com";

type LocalizedMetadataOptions = {
  /** Japanese (default) path, e.g. "/news" or "/" */
  path: string;
  language: Language;
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
};

/**
 * Metadata with canonical + hreflang (ja / en / x-default) alternates,
 * localized Open Graph and Twitter cards.
 */
export function localizedMetadata({
  path,
  language,
  title,
  description,
  image = "/favicon.png",
  noIndex = false,
}: LocalizedMetadataOptions): Metadata {
  const jaPath = path;
  const enPath = path === "/" ? "/en" : `/en${path}`;
  const canonical = language === "en" ? enPath : jaPath;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ja: jaPath,
        en: enPath,
        "x-default": jaPath,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "rt18_formula1",
      locale: language === "en" ? "en_US" : "ja_JP",
      alternateLocale: language === "en" ? ["ja_JP"] : ["en_US"],
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
