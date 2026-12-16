import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "sv",
  title: "Kassa | Butik | rt18_formula1",
  description: "Slutför ditt köp i rt18_formula1-butiken.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
