import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "hu",
  title: "rt18_formula1 | Forma–1-fanart, illusztrációk és legfrissebb hírek",
  description:
    "Az rt18_formula1 Forma–1-fanartot és illusztrációkat, a legfrissebb F1-híreket és a versenynaptárat teszi közzé.",
});

export default async function HungarianHomePage() {
  return <HomeWithLanguage language="hu" />;
}
