import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "sl",
  title: "rt18_formula1 | Fan art Formule 1, ilustracije in najnovejše novice",
  description:
    "rt18_formula1 objavlja fan art in ilustracije Formule 1, najnovejše novice o F1 in koledar dirk.",
});

export default async function SlovenianHomePage() {
  return <HomeWithLanguage language="sl" />;
}
