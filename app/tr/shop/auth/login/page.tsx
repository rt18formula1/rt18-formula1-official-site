import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "tr",
  title: "Giriş Yap | Mağaza | rt18_formula1",
  description: "rt18_formula1 mağazasına giriş yapın.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
