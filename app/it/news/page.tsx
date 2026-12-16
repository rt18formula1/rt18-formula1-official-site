import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "it",
  title: "Notizie | rt18_formula1",
  description: "Ultime notizie di Formula 1, risultati delle gare e classifiche di rt18_formula1. Gli articoli sono pubblicati originariamente in giapponese.",
});

export { default } from "@/app/news/page";
