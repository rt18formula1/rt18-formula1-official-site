import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "fi",
  title: "Ostoskori | Kauppa | rt18_formula1",
  description: "rt18_formula1-kaupan ostoskori.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
