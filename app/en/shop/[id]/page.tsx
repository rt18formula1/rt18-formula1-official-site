import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_en || product.name_ja : "Product";
  const description =
    (product ? product.description_en || product.description_ja : "") ||
    "A product from the rt18_formula1 shop.";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "en",
    title: `${name} | Shop | rt18_formula1`,
    description: String(description).slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
