import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "it",
  title: "Portfolio | rt18_formula1",
  description: "Portfolio di fan art e illustrazioni di F1 di rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
