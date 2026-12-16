import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "lt",
  title: "Portfelis | rt18_formula1",
  description: "rt18_formula1 Formulės 1 fanų kūrybos ir iliustracijų portfelis.",
});

export { default } from "@/app/portfolio/page";
