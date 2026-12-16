import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "fi",
    title: "Kehitysprojekti | Portfolio | rt18_formula1",
    description: "rt18_formula1:n kehitysprojekti.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
