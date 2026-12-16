import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "nl",
  title: "Inloggen | Winkel | rt18_formula1",
  description: "Log in bij de rt18_formula1-winkel.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
