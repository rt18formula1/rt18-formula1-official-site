import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "nl",
  title: "rt18_formula1 | F1-fanart, illustraties en laatste nieuws",
  description:
    "rt18_formula1 deelt Formule 1-fanart en illustraties, het laatste F1-nieuws en de racekalender.",
});

export default async function DutchHomePage() {
  return <HomeWithLanguage language="nl" />;
}
