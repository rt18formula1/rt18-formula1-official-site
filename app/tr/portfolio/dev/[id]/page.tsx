import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "tr",
    title: "Geliştirme Projeleri | Portföy | rt18_formula1",
    description: "rt18_formula1 geliştirme projeleri.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
