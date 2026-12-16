import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "es",
  title: "Finalizar compra | Tienda | rt18_formula1",
  description: "Completa tu compra en la tienda de rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
