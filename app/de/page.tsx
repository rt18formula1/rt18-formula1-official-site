import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "de",
  title: "rt18_formula1 | F1-Fanart, Illustrationen und neueste News",
  description:
    "rt18_formula1 teilt Formel-1-Fanart und Illustrationen, die neuesten F1-News und den Rennkalender.",
});

export default async function GermanHomePage() {
  return <HomeWithLanguage language="de" />;
}
