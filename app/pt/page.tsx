import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "pt",
  title: "rt18_formula1 | Fan art de F1, ilustrações e últimas notícias",
  description:
    "rt18_formula1 compartilha fan art e ilustrações de Fórmula 1, as últimas notícias de F1 e o calendário de corridas.",
});

export default async function PortugueseHomePage() {
  return <HomeWithLanguage language="pt" />;
}
