import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "hr",
  title: "Vijesti | rt18_formula1",
  description: "Najnovije vijesti o Formuli 1, rezultati utrka i poredak od rt18_formula1. Članci se izvorno objavljuju na japanskom.",
});

export { default } from "@/app/news/page";
