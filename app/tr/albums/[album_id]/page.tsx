import { AlbumWithLanguage } from "@/components/album-server";
import { getAlbumsByType } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  const albums = await getAlbumsByType("portfolio");
  const album = albums.find((a) => a.id === album_id);
  const name = album
    ? album.name_en
    : "Albümler";
  const description =
    (album ? (album.description_en) : "") ||
    "rt18_formula1'den Formula 1 hayran çizimi albümleri."
  return localizedMetadata({
    path: `/albums/${album_id}`,
    language: "tr",
    title: `${name} | rt18_formula1`,
    description,
    image: album?.cover_image_url ?? undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  return <AlbumWithLanguage album_id={album_id} language="tr" />;
}
