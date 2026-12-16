import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "fi",
  title: "Uutiset | rt18_formula1",
  description: "Uusimmat Formula 1 -uutiset, kilpailutulokset ja sarjataulukot rt18_formula1:ltä. Artikkelit julkaistaan alun perin japaniksi.",
});

export { default } from "@/app/news/page";
