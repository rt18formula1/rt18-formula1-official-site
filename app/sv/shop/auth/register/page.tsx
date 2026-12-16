import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "sv",
  title: "Skapa konto | Butik | rt18_formula1",
  description: "Skapa ett konto i rt18_formula1-butiken.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
