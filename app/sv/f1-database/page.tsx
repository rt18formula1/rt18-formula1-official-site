import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "sv",
  title: "F1-databas | rt18_formula1",
  description: "Formel 1-databas: schema, loppresultat, förare och team.",
});

export { default } from "@/app/f1-database/page";
