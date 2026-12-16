import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "no",
  title: "rt18_formula1 | Formel 1-fanart, illustrasjoner og siste nyheter",
  description:
    "rt18_formula1 publiserer Formel 1-fanart og illustrasjoner, de nyeste F1-nyhetene og løpskalenderen.",
});

export default async function NorwegianHomePage() {
  return <HomeWithLanguage language="no" />;
}
