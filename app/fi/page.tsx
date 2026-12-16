import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "fi",
  title: "rt18_formula1 | Formula 1 -fanitaide, kuvitukset ja uusimmat uutiset",
  description:
    "rt18_formula1 julkaisee Formula 1 -fanitaidetta ja kuvituksia, uusimmat F1-uutiset sekä kilpailukalenterin.",
});

export default async function FinnishHomePage() {
  return <HomeWithLanguage language="fi" />;
}
