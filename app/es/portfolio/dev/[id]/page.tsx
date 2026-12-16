import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "es",
    title: "Proyecto de desarrollo | Portafolio | rt18_formula1",
    description: "Un proyecto de desarrollo de rt18_formula1.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
