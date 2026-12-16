import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "ko",
  title: "마이페이지 | 숍 | rt18_formula1",
  description: "주문 내역과 일러스트 의뢰 상태를 확인하실 수 있습니다.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
