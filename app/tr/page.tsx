import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "tr",
  title: "rt18_formula1 | Formula 1 Hayran Çizimleri, İllüstrasyonlar ve Son Haberler",
  description:
    "rt18_formula1, Formula 1 hayran çizimlerini ve illüstrasyonlarını, en son F1 haberlerini ve yarış takvimini paylaşır.",
});

export default async function TurkishHomePage() {
  return <HomeWithLanguage language="tr" />;
}
