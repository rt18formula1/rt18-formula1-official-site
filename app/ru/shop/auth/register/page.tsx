import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "ru",
  title: "Создание аккаунта | Магазин | rt18_formula1",
  description: "Создайте аккаунт в магазине rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
