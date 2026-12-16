import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "sk",
  title: "Môj účet | Obchod | rt18_formula1",
  description: "Skontroluj si históriu objednávok a stav svojich objednávok ilustrácií.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
