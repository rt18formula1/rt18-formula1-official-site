import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "de",
  title: "Zur Kasse | Shop | rt18_formula1",
  description: "Schließen Sie Ihren Kauf im rt18_formula1-Shop ab.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
