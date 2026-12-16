import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "da",
  title: "rt18_formula1 | Formel 1-fanart, illustrationer og seneste nyheder",
  description:
    "rt18_formula1 udgiver Formel 1-fanart og illustrationer, de seneste F1-nyheder og løbskalenderen.",
});

export default async function DanishHomePage() {
  return <HomeWithLanguage language="da" />;
}
