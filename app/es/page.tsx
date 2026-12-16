import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "es",
  title: "rt18_formula1 | Fan art de F1, ilustraciones y últimas noticias",
  description:
    "rt18_formula1 comparte fan art e ilustraciones de Fórmula 1, las últimas noticias de F1 y el calendario de carreras.",
});

export default async function SpanishHomePage() {
  return <HomeWithLanguage language="es" />;
}
