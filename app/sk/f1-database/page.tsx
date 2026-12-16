import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "sk",
  title: "Databáza F1 | rt18_formula1",
  description: "Databáza Formuly 1: program, výsledky pretekov, jazdci a tímy.",
});

export { default } from "@/app/f1-database/page";
