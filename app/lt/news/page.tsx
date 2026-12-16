import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "lt",
  title: "Naujienos | rt18_formula1",
  description: "Naujausios Formulės 1 naujienos, lenktynių rezultatai ir rikiuotė iš rt18_formula1. Straipsniai iš pradžių skelbiami japonų kalba.",
});

export { default } from "@/app/news/page";
