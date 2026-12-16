import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "no",
  title: "Kasse | Butikk | rt18_formula1",
  description: "Fullfør kjøpet i rt18_formula1-butikken.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
