import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "sk",
  title: "rt18_formula1 | Fan art Formuly 1, ilustrácie a najnovšie správy",
  description:
    "rt18_formula1 zverejňuje fan art a ilustrácie Formuly 1, najnovšie správy z F1 a kalendár pretekov.",
});

export default async function SlovakHomePage() {
  return <HomeWithLanguage language="sk" />;
}
