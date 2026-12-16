import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "es",
  title: "Iniciar sesión | Tienda | rt18_formula1",
  description: "Inicia sesión en la tienda de rt18_formula1.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
