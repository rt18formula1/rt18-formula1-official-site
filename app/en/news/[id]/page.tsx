import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_en : "News";
  const description =
    ((item ? item.body_en : "") || "").replace(/\[portfolio:[a-f0-9-]+\]/g, "").slice(0, 160) ||
    "Formula 1 news from rt18_formula1. Articles are originally published in Japanese.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "en",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
