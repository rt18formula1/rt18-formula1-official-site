import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "nl",
  title: "Nieuws | rt18_formula1",
  description: "Laatste Formule 1-nieuws, racersultaten en klassementen van rt18_formula1. Artikelen worden oorspronkelijk in het Japans gepubliceerd.",
});

export { default } from "@/app/news/page";
