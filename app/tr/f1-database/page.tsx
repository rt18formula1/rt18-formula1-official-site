import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "tr",
  title: "F1 Veritabanı | rt18_formula1",
  description: "Formula 1 veritabanı: takvim, yarış sonuçları, pilotlar ve takımlar.",
});

export { default } from "@/app/f1-database/page";
