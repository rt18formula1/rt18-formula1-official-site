import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "fr",
  title: "Mon compte | Boutique | rt18_formula1",
  description: "Consultez vos commandes et l’état de vos commandes d’illustrations.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
