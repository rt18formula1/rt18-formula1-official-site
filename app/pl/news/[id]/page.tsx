import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Aktualności";
  const description =
    "Artykuły z aktualnościami o Formule 1 od rt18_formula1. Artykuły są pierwotnie publikowane po japońsku i w wersji polskiej są wyświetlane w oryginale.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "pl",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
