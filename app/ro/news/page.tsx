import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "ro",
  title: "Știri | rt18_formula1",
  description: "Cele mai noi știri Formula 1, rezultate ale curselor și clasamente de la rt18_formula1. Articolele sunt publicate inițial în japoneză.",
});

export { default } from "@/app/news/page";
