import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "de",
  title: "Mein Konto | Shop | rt18_formula1",
  description: "Sehen Sie Ihre Bestellungen und den Status Ihrer Illustrationsaufträge ein.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
