import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "pl",
  title: "Moje konto | Sklep | rt18_formula1",
  description: "Sprawdź historię zamówień i status zamówień ilustracji.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
