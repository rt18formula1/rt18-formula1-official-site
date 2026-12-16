import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "pt",
  title: "Notícias | rt18_formula1",
  description: "Últimas notícias de Fórmula 1, resultados de corridas e classificações de rt18_formula1. Os artigos são publicados originalmente em japonês.",
});

export { default } from "@/app/news/page";
