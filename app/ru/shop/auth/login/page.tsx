import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "ru",
  title: "Вход | Магазин | rt18_formula1",
  description: "Войдите в магазин rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
