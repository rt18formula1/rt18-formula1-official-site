import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "fr",
  title: "Actualités | rt18_formula1",
  description: "Dernières actualités de Formule 1, résultats de course et classements de rt18_formula1. Les articles sont publiés à l’origine en japonais.",
});

export { default } from "@/app/news/page";
