import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Naujienos";
  const description =
    "Formulės 1 naujienų straipsniai iš rt18_formula1. Straipsniai iš pradžių skelbiami japonų kalba, o lietuviškoje versijoje rodomi originalo kalba.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "lt",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
