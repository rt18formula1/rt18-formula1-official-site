import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "it",
  title: "Database F1 | rt18_formula1",
  description: "Database di Formula 1: calendario, risultati delle gare, piloti e team.",
});

export { default } from "@/app/f1-database/page";
