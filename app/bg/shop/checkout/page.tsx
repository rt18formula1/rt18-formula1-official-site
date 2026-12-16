import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "bg",
  title: "Завършване на поръчката | Магазин | rt18_formula1",
  description: "Завърши покупката си в магазина на rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
