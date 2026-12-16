import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "pt",
  title: "Carrinho | Loja | rt18_formula1",
  description: "Seu carrinho na loja rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
