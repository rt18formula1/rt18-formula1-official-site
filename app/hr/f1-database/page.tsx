import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "hr",
  title: "Baza podataka F1 | rt18_formula1",
  description: "Baza podataka Formule 1: raspored, rezultati utrka, vozači i momčadi.",
});

export { default } from "@/app/f1-database/page";
