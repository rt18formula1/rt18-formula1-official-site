import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "pl",
  title: "rt18_formula1 | Fan arty Formuły 1, ilustracje i najnowsze aktualności",
  description:
    "rt18_formula1 publikuje fan arty i ilustracje Formuły 1, najnowsze wiadomości o F1 oraz kalendarz wyścigów.",
});

export default async function PolishHomePage() {
  return <HomeWithLanguage language="pl" />;
}
