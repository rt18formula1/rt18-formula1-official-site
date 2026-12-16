import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "fr",
  title: "Portfolio | rt18_formula1",
  description: "Portfolio de fan art et d’illustrations F1 de rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
