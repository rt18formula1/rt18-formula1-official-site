import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "nl",
  title: "Mijn account | Winkel | rt18_formula1",
  description: "Bekijk je bestellingen en de status van je illustraties op bestelling.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
