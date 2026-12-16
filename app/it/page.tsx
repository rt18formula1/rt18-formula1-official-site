import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "it",
  title: "rt18_formula1 | Fan art di F1, illustrazioni e ultime notizie",
  description:
    "rt18_formula1 condivide fan art e illustrazioni di Formula 1, le ultime notizie di F1 e il calendario delle gare.",
});

export default async function ItalianHomePage() {
  return <HomeWithLanguage language="it" />;
}
