import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "bg",
  title: "Вход | Магазин | rt18_formula1",
  description: "Влез в магазина на rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
