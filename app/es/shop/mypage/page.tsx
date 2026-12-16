import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "es",
  title: "Mi página | Tienda | rt18_formula1",
  description: "Consulta tus pedidos y el estado de tus encargos.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
