import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "fr",
  title: "Base de données F1 | rt18_formula1",
  description: "Base de données de Formule 1 : calendriers, résultats de course, pilotes et écuries.",
});

export { default } from "@/app/f1-database/page";
