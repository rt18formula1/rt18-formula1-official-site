import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "bg",
  title: "rt18_formula1 | Фен арт за Формула 1, илюстрации и най-нови новини",
  description:
    "rt18_formula1 публикува фен арт и илюстрации за Формула 1, най-нови новини за F1 и календар на състезанията.",
});

export default async function BulgarianHomePage() {
  return <HomeWithLanguage language="bg" />;
}
