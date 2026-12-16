import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "hr",
  title: "rt18_formula1 | Fan art Formule 1, ilustracije i najnovije vijesti",
  description:
    "rt18_formula1 objavljuje fan art i ilustracije Formule 1, najnovije vijesti o F1 i kalendar utrka.",
});

export default async function CroatianHomePage() {
  return <HomeWithLanguage language="hr" />;
}
