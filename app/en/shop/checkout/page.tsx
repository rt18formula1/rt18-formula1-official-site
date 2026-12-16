import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "en",
  title: "Checkout | Shop | rt18_formula1",
  description: "Complete your rt18_formula1 shop purchase.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
