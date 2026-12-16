import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "fr",
  title: "Créer un compte | Boutique | rt18_formula1",
  description: "Créez un compte pour la boutique rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
