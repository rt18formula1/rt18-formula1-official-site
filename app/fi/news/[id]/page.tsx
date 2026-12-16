import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Uutiset";
  const description =
    "rt18_formula1:n Formula 1 -uutisartikkelit. Artikkelit julkaistaan alun perin japaniksi ja näytetään suomenkielisessä versiossa alkuperäiskielellä.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "fi",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
