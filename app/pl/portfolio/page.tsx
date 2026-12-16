import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "pl",
  title: "Portfolio | rt18_formula1",
  description: "Portfolio fan artów i ilustracji Formuły 1 od rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
