import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "sv",
  title: "Logga in | Butik | rt18_formula1",
  description: "Logga in i rt18_formula1-butiken.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
