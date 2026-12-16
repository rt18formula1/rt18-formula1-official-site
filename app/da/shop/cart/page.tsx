import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "da",
  title: "Indkøbskurv | Butik | rt18_formula1",
  description: "Indkøbskurven i rt18_formula1-butikken.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
