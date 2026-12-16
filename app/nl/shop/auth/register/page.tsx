import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "nl",
  title: "Account aanmaken | Winkel | rt18_formula1",
  description: "Maak een account aan voor de rt18_formula1-winkel.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
