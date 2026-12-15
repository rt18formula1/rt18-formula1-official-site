import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/language-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://rt18-formula1.meteora-cs.com"
  ),
  other: {
    'google-site-verification': 'G-7V8FYG7SDB',
    'horie-verify': 'hcp-23e11f966809d84358b8c6cef7e2543a',
  },
  title: "rt18_formula1｜F1ファンアート・イラストと最新ニュース",
  description:
    "rt18_formula1は、F1のファンアート・イラストと、最新のF1ニュースやレースカレンダーを発信するサイトです。",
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
    title: "rt18_formula1｜F1ファンアート・イラストと最新ニュース",
    description:
      "rt18_formula1は、F1のファンアート・イラストと、最新のF1ニュースやレースカレンダーを発信するサイトです。",
    url: "/",
    siteName: "rt18_formula1",
    locale: "ja_JP",
    type: "website",
    images: ["/favicon.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "rt18_formula1｜F1ファンアート・イラストと最新ニュース",
    description: "F1のファンアート・イラストと最新ニュース、カレンダーを発信するrt18_formula1のサイトです。",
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
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

import { CartProvider } from "@/components/shop/cart-context";
import { CookieBanner } from "@/components/cookie-banner";
import { DomainMovedBanner } from "@/components/domain-moved-banner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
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
