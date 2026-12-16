import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "pl",
  title: "Baza danych F1 | rt18_formula1",
  description: "Baza danych Formuły 1: harmonogram, wyniki wyścigów, kierowcy i zespoły.",
});

export { default } from "@/app/f1-database/page";
