import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "tr",
  title: "Portföy | rt18_formula1",
  description: "rt18_formula1'den Formula 1 hayran çizimi ve illüstrasyon portföyü.",
});

export { default } from "@/app/portfolio/page";
