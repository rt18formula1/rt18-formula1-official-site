import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "pl",
  title: "Aktualności | rt18_formula1",
  description: "Najnowsze wiadomości o Formule 1, wyniki wyścigów i klasyfikacje od rt18_formula1. Artykuły są pierwotnie publikowane po japońsku.",
});

export { default } from "@/app/news/page";
