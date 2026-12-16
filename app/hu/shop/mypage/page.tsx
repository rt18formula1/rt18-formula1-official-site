import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "hu",
  title: "Fiókom | Bolt | rt18_formula1",
  description: "Ellenőrizd a rendelési előzményeidet és az illusztrációs rendeléseid állapotát.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
