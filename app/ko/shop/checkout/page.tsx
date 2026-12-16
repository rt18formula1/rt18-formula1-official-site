import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "ko",
  title: "결제 | 숍 | rt18_formula1",
  description: "rt18_formula1 숍에서 구매를 완료합니다.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
