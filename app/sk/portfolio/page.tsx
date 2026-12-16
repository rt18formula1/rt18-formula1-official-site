import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "sk",
  title: "Portfólio | rt18_formula1",
  description: "Portfólio fan artu a ilustrácií Formuly 1 od rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
