import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "bg",
  title: "Новини | rt18_formula1",
  description: "Най-нови новини за Формула 1, резултати от състезания и класиране от rt18_formula1. Статиите се публикуват първоначално на японски.",
});

export { default } from "@/app/news/page";
