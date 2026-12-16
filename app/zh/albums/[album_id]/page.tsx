import { AlbumWithLanguage } from "@/components/album-server";
import { getAlbumsByType } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  const albums = await getAlbumsByType("portfolio");
  const album = albums.find((a) => a.id === album_id);
  const name = album ? album.name_ja || album.name_en : "相册";
  const description = "rt18_formula1 的 F1 同人插画相册。";
  return localizedMetadata({
    path: `/albums/${album_id}`,
    language: "zh",
    title: `${name}｜rt18_formula1`,
    description,
    image: album?.cover_image_url ?? undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  return <AlbumWithLanguage album_id={album_id} language="zh" />;
}
