import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "pl",
  title: "Finalizacja zamówienia | Sklep | rt18_formula1",
  description: "Dokończ zakup w sklepie rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
