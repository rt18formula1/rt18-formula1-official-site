import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "뉴스";
  const description =
    "rt18_formula1의 포뮬러 1 뉴스 글입니다. 글은 원래 일본어로 게시되며, 한국어 버전에서는 원문 그대로 표시됩니다.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "ko",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
