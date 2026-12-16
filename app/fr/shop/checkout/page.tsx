import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "fr",
  title: "Finaliser la commande | Boutique | rt18_formula1",
  description: "Finalisez votre achat sur la boutique rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
