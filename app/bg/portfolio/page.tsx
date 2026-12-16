import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "bg",
  title: "Портфолио | rt18_formula1",
  description: "Портфолио с фен арт и илюстрации за Формула 1 от rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
