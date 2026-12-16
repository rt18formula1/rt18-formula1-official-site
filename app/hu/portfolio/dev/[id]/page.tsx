import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "hu",
    title: "Fejlesztési projekt | Portfólió | rt18_formula1",
    description: "Fejlesztési projekt az rt18_formula1-től.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
