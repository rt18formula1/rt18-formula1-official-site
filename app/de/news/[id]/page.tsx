import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "News";
  const description =
    "Formel-1-Newsartikel von rt18_formula1. Die Artikel werden ursprünglich auf Japanisch veröffentlicht; in der deutschen Version werden sie in ihrer Originalsprache angezeigt.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "de",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
