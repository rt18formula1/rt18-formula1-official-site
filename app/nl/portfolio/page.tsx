import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "nl",
  title: "Portfolio | rt18_formula1",
  description: "Portfolio met F1-fanart en illustraties van rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
