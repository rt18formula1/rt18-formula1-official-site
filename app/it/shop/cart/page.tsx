import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "it",
  title: "Carrello | Negozio | rt18_formula1",
  description: "Il tuo carrello nel negozio rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
