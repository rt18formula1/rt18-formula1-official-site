import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "es",
  title: "Portafolio | rt18_formula1",
  description: "Portafolio de fan art e ilustraciones de F1 de rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
