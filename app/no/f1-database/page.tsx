import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "no",
  title: "F1-database | rt18_formula1",
  description: "Formel 1-database: tidsplan, løpsresultater, førere og team.",
});

export { default } from "@/app/f1-database/page";
