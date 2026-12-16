import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "bg",
  title: "Моят акаунт | Магазин | rt18_formula1",
  description: "Провери историята на поръчките си и статуса на поръчките си за илюстрации.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
