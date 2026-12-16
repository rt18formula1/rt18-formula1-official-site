import { PortfolioDetailWithLanguage } from "@/components/portfolio-detail-server";
import { getPortfolioById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getPortfolioById(id);
  const title = item
    ? item.title_en
    : "Portfelis";
  const description = item
    ? (item.body_en || "").slice(0, 160) ||
      "Formulas 1 fanu māksla no rt18_formula1."
    : "Formulas 1 fanu māksla no rt18_formula1.";
  return localizedMetadata({
    path: `/portfolio/${id}`,
    language: "lv",
    title: `${title}｜rt18_formula1`.replace("｜", " | "),
    description,
    image: item?.image_url ?? undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PortfolioDetailWithLanguage id={id} language="lv" />;
}
