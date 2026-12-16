import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Vijesti";
  const description =
    "Članci s vijestima o Formuli 1 od rt18_formula1. Članci se izvorno objavljuju na japanskom i u hrvatskoj verziji prikazuju se na izvornom jeziku.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "hr",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
