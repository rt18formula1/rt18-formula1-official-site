import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "lv",
  title: "rt18_formula1 | Formulas 1 fanu māksla, ilustrācijas un jaunākie jaunumi",
  description:
    "rt18_formula1 publicē Formulas 1 fanu mākslu un ilustrācijas, jaunākos F1 jaunumus un sacīkšu kalendāru.",
});

export default async function LatvianHomePage() {
  return <HomeWithLanguage language="lv" />;
}
