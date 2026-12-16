import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "sv",
  title: "rt18_formula1 | Formel 1-fanart, illustrationer och senaste nyheterna",
  description:
    "rt18_formula1 publicerar Formel 1-fanart och illustrationer, de senaste F1-nyheterna och loppskalendern.",
});

export default async function SwedishHomePage() {
  return <HomeWithLanguage language="sv" />;
}
