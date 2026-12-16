import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "pt",
  title: "Minha conta | Loja | rt18_formula1",
  description: "Consulte seus pedidos e o status das suas ilustrações sob encomenda.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
