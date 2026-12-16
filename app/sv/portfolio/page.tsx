import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "sv",
  title: "Portfolio | rt18_formula1",
  description: "Portfolio med Formel 1-fanart och illustrationer från rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
