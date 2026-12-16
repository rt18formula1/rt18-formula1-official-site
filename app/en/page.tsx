import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "en",
  title: "rt18_formula1 | F1 Fan Art, Illustrations and Latest News",
  description:
    "rt18_formula1 shares Formula 1 fan art and illustrations, the latest F1 news, and the race calendar.",
});

export default async function EnglishHomePage() {
  return <HomeWithLanguage language="en" />;
}
