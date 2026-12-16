import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "hu",
  title: "Bejelentkezés | Bolt | rt18_formula1",
  description: "Jelentkezz be az rt18_formula1 boltjába.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
