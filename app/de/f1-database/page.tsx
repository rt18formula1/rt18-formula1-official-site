import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "de",
  title: "F1-Datenbank | rt18_formula1",
  description: "Formel-1-Datenbank: Kalender, Rennergebnisse, Fahrer und Teams.",
});

export { default } from "@/app/f1-database/page";
