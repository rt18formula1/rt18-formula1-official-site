import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "es",
  title: "Carrito | Tienda | rt18_formula1",
  description: "Tu carrito de la tienda de rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
