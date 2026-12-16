import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "sk",
  title: "Dokončenie objednávky | Obchod | rt18_formula1",
  description: "Dokonči nákup v obchode rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
