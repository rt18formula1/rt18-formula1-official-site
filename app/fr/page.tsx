import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "fr",
  title: "rt18_formula1 | Fan art F1, illustrations et dernières actualités",
  description:
    "rt18_formula1 partage du fan art et des illustrations de Formule 1, les dernières actualités F1 et le calendrier des courses.",
});

export default async function FrenchHomePage() {
  return <HomeWithLanguage language="fr" />;
}
