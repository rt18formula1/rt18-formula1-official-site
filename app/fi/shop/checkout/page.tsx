import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "fi",
  title: "Kassa | Kauppa | rt18_formula1",
  description: "Suorita ostoksesi rt18_formula1-kaupassa.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
