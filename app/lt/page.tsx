import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "lt",
  title: "rt18_formula1 | Formulės 1 fanų kūryba, iliustracijos ir naujausios naujienos",
  description:
    "rt18_formula1 skelbia Formulės 1 fanų kūrybą ir iliustracijas, naujausias F1 naujienas ir lenktynių kalendorių.",
});

export default async function LithuanianHomePage() {
  return <HomeWithLanguage language="lt" />;
}
