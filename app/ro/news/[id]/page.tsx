import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Știri";
  const description =
    "Articole de știri Formula 1 de la rt18_formula1. Articolele sunt publicate inițial în japoneză, iar în versiunea în română sunt afișate în limba originală.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "ro",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
