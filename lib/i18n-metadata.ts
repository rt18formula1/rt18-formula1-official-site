import type { Metadata } from "next";
import type { Language } from "@/lib/i18n";
import { LANGUAGE_OG_LOCALE, LANGUAGE_TAG, pathInLanguage } from "@/lib/i18n";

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
 * Metadata with canonical + hreflang (ja / en / zh-CN / es / fr / de / it / pt / nl / ko / ar / ru / tr / pl / sv / da / fi / no / hu / ro / sk / bg / hr / sl / lt / lv / x-default) alternates,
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
  const enPath = pathInLanguage(path, "en");
  const zhPath = pathInLanguage(path, "zh");
  const esPath = pathInLanguage(path, "es");
  const frPath = pathInLanguage(path, "fr");
  const dePath = pathInLanguage(path, "de");
  const itPath = pathInLanguage(path, "it");
  const ptPath = pathInLanguage(path, "pt");
  const nlPath = pathInLanguage(path, "nl");
  const koPath = pathInLanguage(path, "ko");
  const arPath = pathInLanguage(path, "ar");
  const ruPath = pathInLanguage(path, "ru");
  const trPath = pathInLanguage(path, "tr");
  const plPath = pathInLanguage(path, "pl");
  const svPath = pathInLanguage(path, "sv");
  const daPath = pathInLanguage(path, "da");
  const fiPath = pathInLanguage(path, "fi");
  const noPath = pathInLanguage(path, "no");
  const huPath = pathInLanguage(path, "hu");
  const roPath = pathInLanguage(path, "ro");
  const skPath = pathInLanguage(path, "sk");
  const bgPath = pathInLanguage(path, "bg");
  const hrPath = pathInLanguage(path, "hr");
  const slPath = pathInLanguage(path, "sl");
  const ltPath = pathInLanguage(path, "lt");
  const lvPath = pathInLanguage(path, "lv");
  const canonical = pathInLanguage(path, language);
  const alternateLocales = (Object.keys(LANGUAGE_OG_LOCALE) as Language[])
    .filter((l) => l !== language)
    .map((l) => LANGUAGE_OG_LOCALE[l]);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ja: jaPath,
        en: enPath,
        [LANGUAGE_TAG.zh]: zhPath,
        [LANGUAGE_TAG.es]: esPath,
        [LANGUAGE_TAG.fr]: frPath,
        [LANGUAGE_TAG.de]: dePath,
        [LANGUAGE_TAG.it]: itPath,
        [LANGUAGE_TAG.pt]: ptPath,
        [LANGUAGE_TAG.nl]: nlPath,
        [LANGUAGE_TAG.ko]: koPath,
        [LANGUAGE_TAG.ar]: arPath,
        [LANGUAGE_TAG.ru]: ruPath,
        [LANGUAGE_TAG.tr]: trPath,
        [LANGUAGE_TAG.pl]: plPath,
        [LANGUAGE_TAG.sv]: svPath,
        [LANGUAGE_TAG.da]: daPath,
        [LANGUAGE_TAG.fi]: fiPath,
        [LANGUAGE_TAG.no]: noPath,
        [LANGUAGE_TAG.hu]: huPath,
        [LANGUAGE_TAG.ro]: roPath,
        [LANGUAGE_TAG.sk]: skPath,
        [LANGUAGE_TAG.bg]: bgPath,
        [LANGUAGE_TAG.hr]: hrPath,
        [LANGUAGE_TAG.sl]: slPath,
        [LANGUAGE_TAG.lt]: ltPath,
        [LANGUAGE_TAG.lv]: lvPath,
        "x-default": jaPath,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "rt18_formula1",
      locale: LANGUAGE_OG_LOCALE[language],
      alternateLocale: alternateLocales,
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
