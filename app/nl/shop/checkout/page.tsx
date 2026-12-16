import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "nl",
  title: "Afrekenen | Winkel | rt18_formula1",
  description: "Rond je aankoop af in de rt18_formula1-winkel.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
