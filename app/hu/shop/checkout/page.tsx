import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "hu",
  title: "Pénztár | Bolt | rt18_formula1",
  description: "Fejezd be a vásárlást az rt18_formula1 boltjában.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
