import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "pl",
  title: "Logowanie | Sklep | rt18_formula1",
  description: "Zaloguj się do sklepu rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
