import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "ru",
  title: "Оформление заказа | Магазин | rt18_formula1",
  description: "Завершите покупку в магазине rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
