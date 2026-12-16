import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "ar",
  title: "rt18_formula1 | رسومات معجبي F1 والرسومات وأحدث الأخبار",
  description:
    "يقدم rt18_formula1 رسومات معجبي الفورمولا 1 والرسومات وأحدث أخبار F1 وتقويم السباقات.",
});

export default async function ArabicHomePage() {
  return <HomeWithLanguage language="ar" />;
}
