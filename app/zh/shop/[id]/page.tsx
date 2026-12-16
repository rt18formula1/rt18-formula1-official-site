import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_ja || product.name_en : "商品";
  const description = "rt18_formula1 商店的商品。";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "zh",
    title: `${name}｜商店｜rt18_formula1`,
    description,
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
