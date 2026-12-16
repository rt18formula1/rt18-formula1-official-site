import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "fi",
  title: "Portfolio | rt18_formula1",
  description: "Portfolio, jossa on rt18_formula1:n Formula 1 -fanitaidetta ja kuvituksia.",
});

export { default } from "@/app/portfolio/page";
