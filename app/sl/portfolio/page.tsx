import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "sl",
  title: "Portfelj | rt18_formula1",
  description: "Portfelj fan arta in ilustracij Formule 1 od rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
