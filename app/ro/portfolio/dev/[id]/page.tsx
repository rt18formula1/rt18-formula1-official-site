import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "ro",
    title: "Proiect de dezvoltare | Portofoliu | rt18_formula1",
    description: "Proiect de dezvoltare de la rt18_formula1.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
