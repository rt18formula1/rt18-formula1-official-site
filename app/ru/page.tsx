import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "ru",
  title: "rt18_formula1 | Фан-арт Формулы-1, иллюстрации и последние новости",
  description:
    "rt18_formula1 публикует фан-арт и иллюстрации Формулы-1, последние новости F1 и календарь гонок.",
});

export default async function RussianHomePage() {
  return <HomeWithLanguage language="ru" />;
}
