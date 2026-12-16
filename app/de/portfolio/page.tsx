import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "de",
  title: "Portfolio | rt18_formula1",
  description: "Portfolio mit F1-Fanart und Illustrationen von rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
