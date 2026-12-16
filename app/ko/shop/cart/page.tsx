import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "ko",
  title: "장바구니 | 숍 | rt18_formula1",
  description: "rt18_formula1 숍의 장바구니입니다.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
