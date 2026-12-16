import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "hu",
  title: "Kosár | Bolt | rt18_formula1",
  description: "Az rt18_formula1 boltjának kosara.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
