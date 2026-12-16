import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "tr",
  title: "Haberler | rt18_formula1",
  description: "rt18_formula1'den en son Formula 1 haberleri, yarış sonuçları ve puan durumları. Makaleler başlangıçta Japonca yayımlanır.",
});

export { default } from "@/app/news/page";
