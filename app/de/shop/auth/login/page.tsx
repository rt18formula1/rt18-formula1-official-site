import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "de",
  title: "Anmelden | Shop | rt18_formula1",
  description: "Melden Sie sich im rt18_formula1-Shop an.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
