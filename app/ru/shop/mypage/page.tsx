import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "ru",
  title: "Мой аккаунт | Магазин | rt18_formula1",
  description: "Проверяйте историю заказов и статус заказов иллюстраций.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
