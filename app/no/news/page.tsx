import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "no",
  title: "Nyheter | rt18_formula1",
  description: "Siste Formel 1-nyheter, løpsresultater og mesterskapsstillinger fra rt18_formula1. Artiklene publiseres opprinnelig på japansk.",
});

export { default } from "@/app/news/page";
