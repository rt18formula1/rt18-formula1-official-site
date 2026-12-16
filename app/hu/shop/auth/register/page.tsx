import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "hu",
  title: "Fiók létrehozása | Bolt | rt18_formula1",
  description: "Hozz létre fiókot az rt18_formula1 boltjában.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
