import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "sk",
  title: "Prihlásenie | Obchod | rt18_formula1",
  description: "Prihlás sa do obchodu rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
