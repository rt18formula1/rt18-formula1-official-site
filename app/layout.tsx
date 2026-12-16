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
import { isEnglishPath, stripEnglishPrefix, hasEnglishVersion } from "@/lib/i18n";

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
} as const;

async function currentPathname(): Promise<string> {
  const headerList = await headers();
  return headerList.get("x-pathname") ?? "/";
}

export async function generateMetadata(): Promise<Metadata> {
  const pathname = await currentPathname();
  const language = isEnglishPath(pathname) ? "en" : "ja";
  const copy = SITE_COPY[language];
  const basePath = stripEnglishPrefix(pathname);
  const canonical = pathname;
  const alternates: Metadata["alternates"] = hasEnglishVersion(basePath)
    ? {
        canonical,
        languages: {
          ja: basePath,
          en: basePath === "/" ? "/en" : `/en${basePath}`,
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
    ],
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonical,
      siteName: "rt18_formula1",
      locale: copy.locale,
      alternateLocale: [language === "en" ? "ja_JP" : "en_US"],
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
  const lang = isEnglishPath(pathname) ? "en" : "ja";
  return (
    <html lang={lang} className="h-full antialiased">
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
