import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "lt",
  title: "Prisijungimas | Parduotuvė | rt18_formula1",
  description: "Prisijunk prie rt18_formula1 parduotuvės.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
