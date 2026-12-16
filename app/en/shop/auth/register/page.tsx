import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "en",
  title: "Sign Up | Shop | rt18_formula1",
  description: "Create an account for the rt18_formula1 shop.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
