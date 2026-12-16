import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "sv",
  title: "Kundvagn | Butik | rt18_formula1",
  description: "Kundvagnen i rt18_formula1-butiken.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
