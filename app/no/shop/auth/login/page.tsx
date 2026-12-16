import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "no",
  title: "Logg inn | Butikk | rt18_formula1",
  description: "Logg inn i rt18_formula1-butikken.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
