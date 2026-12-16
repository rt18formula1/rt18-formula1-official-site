import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "ro",
  title: "Portofoliu | rt18_formula1",
  description: "Portofoliu cu fan art și ilustrații Formula 1 de la rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
