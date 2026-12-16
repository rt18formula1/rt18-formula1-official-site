import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_en || product.name_ja : "Продукти";
  const description =
    (product ? product.description_en || product.description_ja : "") ||
    "Продукти от магазина на rt18_formula1.";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "bg",
    title: `${name} | Магазин | rt18_formula1`,
    description: String(description).slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
