import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "fr",
  title: "Panier | Boutique | rt18_formula1",
  description: "Votre panier sur la boutique rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
