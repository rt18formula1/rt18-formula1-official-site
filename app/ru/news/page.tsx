import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "ru",
  title: "Новости | rt18_formula1",
  description: "Последние новости Формулы-1, результаты гонок и турнирные таблицы от rt18_formula1. Статьи изначально публикуются на японском языке.",
});

export { default } from "@/app/news/page";
