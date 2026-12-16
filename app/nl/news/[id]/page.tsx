import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Nieuws";
  const description =
    "Formule 1-nieuwsartikel van rt18_formula1. Artikelen worden oorspronkelijk in het Japans gepubliceerd; in de Nederlandse versie worden ze in de oorspronkelijke taal getoond.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "nl",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
