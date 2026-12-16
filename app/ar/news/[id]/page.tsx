import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "الأخبار";
  const description =
    "مقالات أخبار الفورمولا 1 من rt18_formula1. تُنشر المقالات أصلًا باليابانية، وتظهر في النسخة العربية كما هي في الأصل.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "ar",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
