import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Notizie";
  const description =
    "Articolo di notizie di Formula 1 di rt18_formula1. Gli articoli sono pubblicati originariamente in giapponese; nella versione italiana vengono mostrati nella loro lingua originale.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "it",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
