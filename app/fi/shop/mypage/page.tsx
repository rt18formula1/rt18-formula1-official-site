import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "fi",
  title: "Oma tili | Kauppa | rt18_formula1",
  description: "Tarkista tilaushistoriasi ja kuvitustilaustesi tila.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
