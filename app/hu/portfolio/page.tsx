import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "hu",
  title: "Portfólió | rt18_formula1",
  description: "Portfólió Forma–1-fanarttal és illusztrációkkal az rt18_formula1-től.",
});

export { default } from "@/app/portfolio/page";
