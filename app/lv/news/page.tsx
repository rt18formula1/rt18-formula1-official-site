import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "lv",
  title: "Jaunumi | rt18_formula1",
  description: "Jaunākie Formulas 1 jaunumi, sacīkšu rezultāti un kopvērtējums no rt18_formula1. Raksti sākotnēji tiek publicēti japāņu valodā.",
});

export { default } from "@/app/news/page";
