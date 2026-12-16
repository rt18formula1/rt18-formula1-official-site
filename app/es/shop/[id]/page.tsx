import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_en || product.name_ja : "Producto";
  const description =
    (product ? product.description_en || product.description_ja : "") ||
    "Un producto de la tienda de rt18_formula1.";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "es",
    title: `${name} | Tienda | rt18_formula1`,
    description: String(description).slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
