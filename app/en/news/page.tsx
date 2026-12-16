import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "en",
  title: "News | rt18_formula1",
  description: "Latest Formula 1 news, race results and qualifying results from rt18_formula1.",
});

export { default } from "@/app/news/page";
