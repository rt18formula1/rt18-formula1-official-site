import { BacknumberWithLanguage } from "@/components/backnumber-server";
import { getAlbumsByType } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  const albums = await getAlbumsByType("backnumber");
  const album = albums.find((a) => a.id === album_id);
  const name = album
    ? album.name_en
    : "Números anteriores";
  const description =
    (album ? (album.description_en) : "") ||
    "Números anteriores de noticias de rt18_formula1."
  return localizedMetadata({
    path: `/backnumber/${album_id}`,
    language: "es",
    title: `${name} | rt18_formula1`,
    description,
    image: album?.cover_image_url ?? undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  return <BacknumberWithLanguage album_id={album_id} language="es" />;
}
