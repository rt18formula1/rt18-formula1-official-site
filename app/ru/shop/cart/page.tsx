import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "ru",
  title: "Корзина | Магазин | rt18_formula1",
  description: "Корзина магазина rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
