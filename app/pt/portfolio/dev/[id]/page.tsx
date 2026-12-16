import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "pt",
    title: "Projeto de desenvolvimento | Portfólio | rt18_formula1",
    description: "Um projeto de desenvolvimento de rt18_formula1.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
