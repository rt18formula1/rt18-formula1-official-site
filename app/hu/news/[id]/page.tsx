import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Hírek";
  const description =
    "Forma–1-hírcikkek az rt18_formula1-től. A cikkek eredetileg japánul jelennek meg, és a magyar változatban eredeti nyelvükön láthatók.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "hu",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
