import { BacknumberWithLanguage } from "@/components/backnumber-server";
import { getAlbumsByType } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  const albums = await getAlbumsByType("backnumber");
  const album = albums.find((a) => a.id === album_id);
  const name = album
    ? album.name_ja || album.name_en
    : "バックナンバー";
  const description =
    (album ? (album.description_ja || album.description_en) : "") ||
    "rt18_formula1のニュース・バックナンバーです。"
  return localizedMetadata({
    path: `/backnumber/${album_id}`,
    language: "ja",
    title: `${name}｜rt18_formula1`,
    description,
    image: album?.cover_image_url ?? undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  return <BacknumberWithLanguage album_id={album_id} language="ja" />;
}
