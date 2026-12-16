import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "it",
  title: "Il mio account | Negozio | rt18_formula1",
  description: "Consulta i tuoi ordini e lo stato delle tue illustrazioni su commissione.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
