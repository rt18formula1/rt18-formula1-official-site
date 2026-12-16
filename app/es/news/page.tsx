import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "es",
  title: "Noticias | rt18_formula1",
  description: "Últimas noticias de Fórmula 1, resultados de carreras y clasificaciones de rt18_formula1. Los artículos se publican originalmente en japonés.",
});

export { default } from "@/app/news/page";
