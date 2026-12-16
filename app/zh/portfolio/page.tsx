import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "zh",
  title: "作品集｜rt18_formula1",
  description: "rt18_formula1 的 F1 同人插画作品集。",
});

export { default } from "@/app/portfolio/page";
