import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "de",
  title: "Konto erstellen | Shop | rt18_formula1",
  description: "Erstellen Sie ein Konto für den rt18_formula1-Shop.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
