import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "nl",
  title: "Winkelwagen | Winkel | rt18_formula1",
  description: "Je winkelwagen in de rt18_formula1-winkel.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
