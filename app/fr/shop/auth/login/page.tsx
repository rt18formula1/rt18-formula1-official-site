import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "fr",
  title: "Connexion | Boutique | rt18_formula1",
  description: "Connectez-vous à la boutique rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
