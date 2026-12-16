import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "sl",
    title: "Projekt v razvoju | Portfelj | rt18_formula1",
    description: "Projekt v razvoju od rt18_formula1.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
