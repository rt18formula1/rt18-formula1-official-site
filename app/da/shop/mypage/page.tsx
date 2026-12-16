import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "da",
  title: "Min konto | Butik | rt18_formula1",
  description: "Tjek din ordrehistorik og status for dine illustrationsbestillinger.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
