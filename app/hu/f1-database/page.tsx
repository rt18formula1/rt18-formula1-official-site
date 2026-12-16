import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "hu",
  title: "F1-adatbázis | rt18_formula1",
  description: "Forma–1-adatbázis: menetrend, futameredmények, versenyzők és csapatok.",
});

export { default } from "@/app/f1-database/page";
