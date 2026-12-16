import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "es",
  title: "Crear cuenta | Tienda | rt18_formula1",
  description: "Crea una cuenta para la tienda de rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
