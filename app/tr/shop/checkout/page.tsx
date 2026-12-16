import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "tr",
  title: "Ödeme | Mağaza | rt18_formula1",
  description: "rt18_formula1 mağazasında satın almayı tamamlayın.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
