import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "da",
  title: "Nyheder | rt18_formula1",
  description: "De seneste Formel 1-nyheder, løbsresultater og stillinger fra rt18_formula1. Artiklerne udgives oprindeligt på japansk.",
});

export { default } from "@/app/news/page";
