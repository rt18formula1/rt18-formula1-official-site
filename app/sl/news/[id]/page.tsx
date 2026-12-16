import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Novice";
  const description =
    "Članki z novicami o Formuli 1 od rt18_formula1. Članki so izvirno objavljeni v japonščini in so v slovenski različici prikazani v izvirnem jeziku.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "sl",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
