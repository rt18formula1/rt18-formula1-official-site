import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "sk",
  title: "Novinky | rt18_formula1",
  description: "Najnovšie správy z Formuly 1, výsledky pretekov a poradie od rt18_formula1. Články sa pôvodne zverejňujú v japončine.",
});

export { default } from "@/app/news/page";
