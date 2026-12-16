import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "no",
  title: "Opprett konto | Butikk | rt18_formula1",
  description: "Opprett en konto i rt18_formula1-butikken.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
