import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "de",
  title: "News | rt18_formula1",
  description: "Neueste Formel-1-News, Rennergebnisse und Wertungen von rt18_formula1. Die Artikel werden ursprünglich auf Japanisch veröffentlicht.",
});

export { default } from "@/app/news/page";
