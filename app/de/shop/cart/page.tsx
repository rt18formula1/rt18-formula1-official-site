import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "de",
  title: "Warenkorb | Shop | rt18_formula1",
  description: "Ihr Warenkorb im rt18_formula1-Shop.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
