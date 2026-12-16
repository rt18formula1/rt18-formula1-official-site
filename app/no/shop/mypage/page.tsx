import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "no",
  title: "Min konto | Butikk | rt18_formula1",
  description: "Sjekk ordrehistorikken din og statusen for illustrasjonsbestillingene dine.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
