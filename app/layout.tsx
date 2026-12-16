import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/language-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CartProvider } from "@/components/shop/cart-context";
import { CookieBanner } from "@/components/cookie-banner";
import { DomainMovedBanner } from "@/components/domain-moved-banner";
import { LANGUAGE_TAG, hasLocalizedVersion, languageFromPathname, pathInLanguage, stripLanguagePrefix } from "@/lib/i18n";

const SITE_COPY = {
  ja: {
    title: "rt18_formula1｜F1ファンアート・イラストと最新ニュース",
    description:
      "rt18_formula1は、F1のファンアート・イラストと、最新のF1ニュースやレースカレンダーを発信するサイトです。",
    twitterDescription:
      "F1のファンアート・イラストと最新ニュース、カレンダーを発信するrt18_formula1のサイトです。",
    locale: "ja_JP",
  },
  en: {
    title: "rt18_formula1 | F1 Fan Art, Illustrations and Latest News",
    description:
      "rt18_formula1 shares Formula 1 fan art and illustrations, the latest F1 news, and the race calendar.",
    twitterDescription:
      "F1 fan art and illustrations, the latest Formula 1 news, and the race calendar from rt18_formula1.",
    locale: "en_US",
  },
  zh: {
    title: "rt18_formula1｜F1同人插画与最新新闻",
    description:
      "rt18_formula1 分享 Formula 1 同人插画、最新 F1 新闻与赛事日历。",
    twitterDescription:
      "rt18_formula1 的 F1 同人插画、最新 Formula 1 新闻与赛事日历。",
    locale: "zh_CN",
  },
  es: {
    title: "rt18_formula1 | Fan art de F1, ilustraciones y últimas noticias",
    description:
      "rt18_formula1 comparte fan art e ilustraciones de Fórmula 1, las últimas noticias de F1 y el calendario de carreras.",
    twitterDescription:
      "Fan art e ilustraciones de F1, las últimas noticias de Fórmula 1 y el calendario de carreras de rt18_formula1.",
    locale: "es_ES",
  },
  fr: {
    title: "rt18_formula1 | Fan art F1, illustrations et dernières actualités",
    description:
      "rt18_formula1 partage du fan art et des illustrations de Formule 1, les dernières actualités F1 et le calendrier des courses.",
    twitterDescription:
      "Fan art et illustrations F1, dernières actualités de Formule 1 et calendrier des courses de rt18_formula1.",
    locale: "fr_FR",
  },
  de: {
    title: "rt18_formula1 | F1-Fanart, Illustrationen und neueste News",
    description:
      "rt18_formula1 teilt Formel-1-Fanart und Illustrationen, die neuesten F1-News und den Rennkalender.",
    twitterDescription:
      "F1-Fanart und Illustrationen, die neuesten Formel-1-News und der Rennkalender von rt18_formula1.",
    locale: "de_DE",
  },
  it: {
    title: "rt18_formula1 | Fan art di F1, illustrazioni e ultime notizie",
    description:
      "rt18_formula1 condivide fan art e illustrazioni di Formula 1, le ultime notizie di F1 e il calendario delle gare.",
    twitterDescription:
      "Fan art e illustrazioni di F1, le ultime notizie di Formula 1 e il calendario delle gare di rt18_formula1.",
    locale: "it_IT",
  },
  pt: {
    title: "rt18_formula1 | Fan art de F1, ilustrações e últimas notícias",
    description:
      "rt18_formula1 compartilha fan art e ilustrações de Fórmula 1, as últimas notícias de F1 e o calendário de corridas.",
    twitterDescription:
      "Fan art e ilustrações de F1, as últimas notícias de Fórmula 1 e o calendário de corridas de rt18_formula1.",
    locale: "pt_BR",
  },
  nl: {
    title: "rt18_formula1 | F1-fanart, illustraties en laatste nieuws",
    description:
      "rt18_formula1 deelt Formule 1-fanart en illustraties, het laatste F1-nieuws en de racekalender.",
    twitterDescription:
      "F1-fanart en illustraties, het laatste Formule 1-nieuws en de racekalender van rt18_formula1.",
    locale: "nl_NL",
  },
  ko: {
    title: "rt18_formula1 | F1 팬아트, 일러스트와 최신 뉴스",
    description:
      "rt18_formula1은 포뮬러 1 팬아트와 일러스트, 최신 F1 뉴스와 레이스 캘린더를 전합니다.",
    twitterDescription:
      "rt18_formula1의 F1 팬아트와 일러스트, 최신 포뮬러 1 뉴스와 레이스 캘린더입니다.",
    locale: "ko_KR",
  },
  ar: {
    title: "rt18_formula1 | رسومات معجبي F1 والرسومات وأحدث الأخبار",
    description:
      "يقدم rt18_formula1 رسومات معجبي الفورمولا 1 والرسومات وأحدث أخبار F1 وتقويم السباقات.",
    twitterDescription:
      "رسومات معجبي F1 والرسومات وأحدث أخبار الفورمولا 1 وتقويم السباقات من rt18_formula1.",
    locale: "ar_AR",
  },
  ru: {
    title: "rt18_formula1 | Фан-арт Формулы-1, иллюстрации и последние новости",
    description:
      "rt18_formula1 публикует фан-арт и иллюстрации Формулы-1, последние новости F1 и календарь гонок.",
    twitterDescription:
      "Фан-арт и иллюстрации Формулы-1, последние новости Формулы-1 и календарь гонок от rt18_formula1.",
    locale: "ru_RU",
  },
  pl: {
    title: "rt18_formula1 | Fan arty F1, ilustracje i najnowsze aktualności",
    description:
      "rt18_formula1 publikuje fan arty i ilustracje Formuły 1, najnowsze wiadomości o F1 oraz kalendarz wyścigów.",
    twitterDescription:
      "Fan arty i ilustracje F1, najnowsze wiadomości o Formule 1 oraz kalendarz wyścigów od rt18_formula1.",
    locale: "pl_PL",
  },
  sv: {
    title: "rt18_formula1 | F1-fanart, illustrationer och senaste nyheterna",
    description:
      "rt18_formula1 publicerar Formel 1-fanart och illustrationer, de senaste F1-nyheterna och loppskalendern.",
    twitterDescription:
      "F1-fanart och illustrationer, de senaste Formel 1-nyheterna och loppskalendern från rt18_formula1.",
    locale: "sv_SE",
  },
  da: {
    title: "rt18_formula1 | F1-fanart, illustrationer og seneste nyheder",
    description:
      "rt18_formula1 udgiver Formel 1-fanart og illustrationer, de seneste F1-nyheder og løbskalenderen.",
    twitterDescription:
      "F1-fanart og illustrationer, de seneste Formel 1-nyheder og løbskalenderen fra rt18_formula1.",
    locale: "da_DK",
  },
  fi: {
    title: "rt18_formula1 | F1-fanitaide, kuvitukset ja uusimmat uutiset",
    description:
      "rt18_formula1 julkaisee Formula 1 -fanitaidetta ja kuvituksia, uusimmat F1-uutiset sekä kilpailukalenterin.",
    twitterDescription:
      "F1-fanitaidetta ja kuvituksia, uusimmat Formula 1 -uutiset sekä kilpailukalenteri rt18_formula1:ltä.",
    locale: "fi_FI",
  },
  no: {
    title: "rt18_formula1 | F1-fanart, illustrasjoner og siste nyheter",
    description:
      "rt18_formula1 publiserer Formel 1-fanart og illustrasjoner, de nyeste F1-nyhetene og løpskalenderen.",
    twitterDescription:
      "F1-fanart og illustrasjoner, de nyeste Formel 1-nyhetene og løpskalenderen fra rt18_formula1.",
    locale: "nb_NO",
  },
  hu: {
    title: "rt18_formula1 | F1-fanart, illusztrációk és legfrissebb hírek",
    description:
      "Az rt18_formula1 Forma–1-fanartot és illusztrációkat, a legfrissebb F1-híreket és a versenynaptárat teszi közzé.",
    twitterDescription:
      "F1-fanart és illusztrációk, a legfrissebb Forma–1-hírek és a versenynaptár az rt18_formula1-től.",
    locale: "hu_HU",
  },
  ro: {
    title: "rt18_formula1 | Fan art F1, ilustrații și cele mai noi știri",
    description:
      "rt18_formula1 publică fan art și ilustrații Formula 1, cele mai noi știri F1 și calendarul curselor.",
    twitterDescription:
      "Fan art și ilustrații F1, cele mai noi știri Formula 1 și calendarul curselor de la rt18_formula1.",
    locale: "ro_RO",
  },
  sk: {
    title: "rt18_formula1 | Fan art F1, ilustrácie a najnovšie správy",
    description:
      "rt18_formula1 zverejňuje fan art a ilustrácie Formuly 1, najnovšie správy z F1 a kalendár pretekov.",
    twitterDescription:
      "Fan art a ilustrácie F1, najnovšie správy z Formuly 1 a kalendár pretekov od rt18_formula1.",
    locale: "sk_SK",
  },
  bg: {
    title: "rt18_formula1 | Фен арт за F1, илюстрации и най-нови новини",
    description:
      "rt18_formula1 публикува фен арт и илюстрации за Формула 1, най-нови новини за F1 и календар на състезанията.",
    twitterDescription:
      "Фен арт и илюстрации за F1, най-нови новини за Формула 1 и календар на състезанията от rt18_formula1.",
    locale: "bg_BG",
  },
  hr: {
    title: "rt18_formula1 | Fan art F1, ilustracije i najnovije vijesti",
    description:
      "rt18_formula1 objavljuje fan art i ilustracije Formule 1, najnovije vijesti o F1 i kalendar utrka.",
    twitterDescription:
      "Fan art i ilustracije F1, najnovije vijesti o Formuli 1 i kalendar utrka od rt18_formula1.",
    locale: "hr_HR",
  },
  sl: {
    title: "rt18_formula1 | Fan art F1, ilustracije in najnovejše novice",
    description:
      "rt18_formula1 objavlja fan art in ilustracije Formule 1, najnovejše novice o F1 in koledar dirk.",
    twitterDescription:
      "Fan art in ilustracije F1, najnovejše novice o Formuli 1 in koledar dirk od rt18_formula1.",
    locale: "sl_SI",
  },
  lt: {
    title: "rt18_formula1 | F1 fanų kūryba, iliustracijos ir naujausios naujienos",
    description:
      "rt18_formula1 skelbia Formulės 1 fanų kūrybą ir iliustracijas, naujausias F1 naujienas ir lenktynių kalendorių.",
    twitterDescription:
      "F1 fanų kūryba ir iliustracijos, naujausios Formulės 1 naujienos ir lenktynių kalendorius iš rt18_formula1.",
    locale: "lt_LT",
  },
  lv: {
    title: "rt18_formula1 | F1 fanu māksla, ilustrācijas un jaunākie jaunumi",
    description:
      "rt18_formula1 publicē Formulas 1 fanu mākslu un ilustrācijas, jaunākos F1 jaunumus un sacīkšu kalendāru.",
    twitterDescription:
      "F1 fanu māksla un ilustrācijas, jaunākie Formulas 1 jaunumi un sacīkšu kalendārs no rt18_formula1.",
    locale: "lv_LV",
  },
  tr: {
    title: "rt18_formula1 | Formula 1 Hayran Çizimleri, İllüstrasyonlar ve Son Haberler",
    description:
      "rt18_formula1, Formula 1 hayran çizimlerini ve illüstrasyonlarını, en son F1 haberlerini ve yarış takvimini paylaşır.",
    twitterDescription:
      "rt18_formula1'den Formula 1 hayran çizimleri ve illüstrasyonlar, en son Formula 1 haberleri ve yarış takvimi.",
    locale: "tr_TR",
  },
} as const;

async function currentPathname(): Promise<string> {
  const headerList = await headers();
  return headerList.get("x-pathname") ?? "/";
}

export async function generateMetadata(): Promise<Metadata> {
  const pathname = await currentPathname();
  const language = languageFromPathname(pathname) ?? "ja";
  const copy = SITE_COPY[language];
  const basePath = stripLanguagePrefix(pathname);
  const canonical = pathname;
  const alternates: Metadata["alternates"] = hasLocalizedVersion(basePath)
    ? {
        canonical,
        languages: {
          ja: basePath,
          en: pathInLanguage(basePath, "en"),
          "zh-CN": pathInLanguage(basePath, "zh"),
          es: pathInLanguage(basePath, "es"),
          fr: pathInLanguage(basePath, "fr"),
          de: pathInLanguage(basePath, "de"),
          it: pathInLanguage(basePath, "it"),
          pt: pathInLanguage(basePath, "pt"),
          nl: pathInLanguage(basePath, "nl"),
          ko: pathInLanguage(basePath, "ko"),
          ar: pathInLanguage(basePath, "ar"),
          ru: pathInLanguage(basePath, "ru"),
          tr: pathInLanguage(basePath, "tr"),
          pl: pathInLanguage(basePath, "pl"),
          sv: pathInLanguage(basePath, "sv"),
          da: pathInLanguage(basePath, "da"),
          fi: pathInLanguage(basePath, "fi"),
          no: pathInLanguage(basePath, "no"),
          hu: pathInLanguage(basePath, "hu"),
          ro: pathInLanguage(basePath, "ro"),
          sk: pathInLanguage(basePath, "sk"),
          bg: pathInLanguage(basePath, "bg"),
          hr: pathInLanguage(basePath, "hr"),
          sl: pathInLanguage(basePath, "sl"),
          lt: pathInLanguage(basePath, "lt"),
          lv: pathInLanguage(basePath, "lv"),
          "x-default": basePath,
        },
      }
    : { canonical };

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://rt18-formula1.meteora-cs.com"
    ),
    other: {
      "google-site-verification": "G-7V8FYG7SDB",
      "horie-verify": "hcp-23e11f966809d84358b8c6cef7e2543a",
    },
    title: copy.title,
    description: copy.description,
    keywords: [
      "Formula 1",
      "F1 fan art",
      "F1 illustrations",
      "F1 news",
      "motorsport art",
      "F1 artwork",
      "racing illustrations",
      "rt18_formula1",
      "F1插画",
      "F1同人图",
      "F1新闻",
      "fan art F1",
      "ilustraciones F1",
      "noticias F1",
      "illustrations F1",
      "actualités F1",
      "F1-Fanart",
      "F1 Illustrationen",
      "F1 News",
      "fan art F1",
      "illustrazioni F1",
      "notizie F1",
      "fan art F1",
      "ilustrações F1",
      "notícias F1",
      "fanart F1",
      "illustraties F1",
      "nieuws F1",
      "F1 팬아트",
      "F1 일러스트",
      "F1 뉴스",
      "رسومات معجبي F1",
      "رسومات F1",
      "أخبار F1",
      "фан-арт Формулы-1",
      "иллюстрации F1",
      "новости F1",
      "Formula 1 hayran çizimi",
      "F1 illüstrasyonları",
      "F1 haberleri",
      "fan art F1",
      "ilustracje F1",
      "aktualności F1",
      "F1-fanart",
      "F1-illustrationer",
      "F1-nyheter",
      "F1-fanart",
      "F1-illustrationer",
      "F1-nyheder",
      "F1-fanitaide",
      "F1-kuvitukset",
      "F1-uutiset",
      "F1-fanart",
      "F1-illustrasjoner",
      "F1-nyheter",
      "F1-fanart",
      "F1-illusztrációk",
      "F1-hírek",
      "fan art F1",
      "ilustrații F1",
      "știri F1",
      "fan art F1",
      "ilustrácie F1",
      "správy F1",
      "фен арт F1",
      "илюстрации F1",
      "новини F1",
      "fan art F1",
      "ilustracije F1",
      "vijesti F1",
      "fan art F1",
      "iliustracijos F1",
      "F1 naujienos",
      "F1 fanu māksla",
      "F1 ilustrācijas",
      "F1 jaunumi",
    ],
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonical,
      siteName: "rt18_formula1",
      locale: copy.locale,
      alternateLocale: ["ja_JP", "en_US", "zh_CN", "es_ES", "fr_FR", "de_DE", "it_IT", "pt_BR", "nl_NL", "ko_KR", "ar_AR", "ru_RU", "tr_TR", "pl_PL", "sv_SE", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV"].filter((l) => l !== copy.locale),
      type: "website",
      images: ["/favicon.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.twitterDescription,
      images: ["/favicon.png"],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: "rt18_f1",
    },
    icons: {
      icon: [
        { url: "/favicon.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    alternates,
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = await currentPathname();
  const language = languageFromPathname(pathname) ?? "ja";
  const lang = LANGUAGE_TAG[language];
  return (
    <html lang={lang} dir={language === "ar" ? "rtl" : "ltr"} className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-black">
        <DomainMovedBanner />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-7V8FYG7SDB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-7V8FYG7SDB');
          `}
        </Script>
        <LanguageProvider>
          <CartProvider>
            {children}
            <CookieBanner />
          </CartProvider>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
