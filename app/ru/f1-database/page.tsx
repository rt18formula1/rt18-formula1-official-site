import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "ru",
  title: "База данных F1 | rt18_formula1",
  description: "База данных Формулы-1: календарь, результаты гонок, пилоты и команды.",
});

export { default } from "@/app/f1-database/page";
