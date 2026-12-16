import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "lv",
  title: "Portfelis | rt18_formula1",
  description: "rt18_formula1 Formulas 1 fanu mākslas un ilustrāciju portfelis.",
});

export { default } from "@/app/portfolio/page";
