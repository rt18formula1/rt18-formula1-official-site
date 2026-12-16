import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "sl",
  title: "Novice | rt18_formula1",
  description: "Najnovejše novice o Formuli 1, rezultati dirk in razvrstitev od rt18_formula1. Članki so izvirno objavljeni v japonščini.",
});

export { default } from "@/app/news/page";
