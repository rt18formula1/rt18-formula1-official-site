import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "ro",
  title: "rt18_formula1 | Fan art Formula 1, ilustrații și cele mai noi știri",
  description:
    "rt18_formula1 publică fan art și ilustrații Formula 1, cele mai noi știri F1 și calendarul curselor.",
});

export default async function RomanianHomePage() {
  return <HomeWithLanguage language="ro" />;
}
