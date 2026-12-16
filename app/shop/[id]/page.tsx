import { getProductById } from "@/lib/supabase-queries";
import { ProductDetail } from "@/components/shop/product-detail";
import { notFound } from "next/navigation";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_ja || product.name_en : "商品";
  const description =
    (product ? product.description_ja || product.description_en : "") ||
    "rt18_formula1ショップの商品です。";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "ja",
    title: `${name}｜ショップ｜rt18_formula1`,
    description: String(description).slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product as any} />;
}
