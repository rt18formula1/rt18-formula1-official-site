import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "sv",
  title: "Nyheter | rt18_formula1",
  description: "De senaste Formel 1-nyheterna, loppresultaten och ställningarna från rt18_formula1. Artiklarna publiceras ursprungligen på japanska.",
});

export { default } from "@/app/news/page";
