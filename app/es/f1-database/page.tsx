import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "es",
  title: "Base de datos de F1 | rt18_formula1",
  description: "Base de datos de Fórmula 1 con calendarios, resultados de carreras, pilotos y equipos.",
});

export { default } from "@/app/f1-database/page";
