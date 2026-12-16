import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "ro",
  title: "Finalizare comandă | Magazin | rt18_formula1",
  description: "Finalizează achiziția în magazinul rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
