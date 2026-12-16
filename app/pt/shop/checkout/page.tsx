import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "pt",
  title: "Checkout | Loja | rt18_formula1",
  description: "Conclua sua compra na loja rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
