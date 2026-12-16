import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "sv",
  title: "Mitt konto | Butik | rt18_formula1",
  description: "Kontrollera din orderhistorik och statusen för dina illustrationsbeställningar.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
