import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "fi",
  title: "F1-tietokanta | rt18_formula1",
  description: "Formula 1 -tietokanta: aikataulu, kilpailutulokset, kuljettajat ja tallit.",
});

export { default } from "@/app/f1-database/page";
