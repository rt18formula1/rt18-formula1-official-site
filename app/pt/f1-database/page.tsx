import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "pt",
  title: "Banco de dados F1 | rt18_formula1",
  description: "Banco de dados de Fórmula 1: calendário, resultados de corridas, pilotos e equipes.",
});

export { default } from "@/app/f1-database/page";
