import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "fi",
  title: "Kirjaudu sisään | Kauppa | rt18_formula1",
  description: "Kirjaudu sisään rt18_formula1-kauppaan.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
