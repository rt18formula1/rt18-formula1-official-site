import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "en",
  title: "Portfolio | rt18_formula1",
  description: "F1 fan art and illustration portfolio by rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
