import { SiteHeader } from "@/components/site-header";
import { getAlbumsByType, getPortfolioByAlbumId } from "@/lib/supabase-queries";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import type { Language } from "@/lib/i18n";

export async function AlbumWithLanguage({ album_id, language }: { album_id: string; language: Language }) {
  const prefix = language === "ja" ? "" : `/${language}`;
  const ja = language === "ja";
  const zh = language === "zh";
  const es = language === "es";
  const fr = language === "fr";
  const de = language === "de";
  const it = language === "it";
  const pt = language === "pt";
  const nl = language === "nl";
  const ko = language === "ko";
  const ar = language === "ar";
  const ru = language === "ru";
  const tr = language === "tr";
  const pl = language === "pl";
  const sv = language === "sv";
  const hu = language === "hu";
  const ro = language === "ro";
  const sk = language === "sk";
  const bg = language === "bg";
  const hr = language === "hr";
  const sl = language === "sl";
  const lt = language === "lt";
  const lv = language === "lv";
  const no = language === "no";
  const fi = language === "fi";
  const da = language === "da";

  // First verify the album exists
  const albums = await getAlbumsByType("portfolio");
  const album = albums.find((a) => a.id === album_id);

  if (!album) {
    notFound();
  }

  // Fetch portfolio items belonging to this album
  const portfolioList = await getPortfolioByAlbumId(album.id);

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href={`${prefix}/portfolio`} className="text-gray-500 hover:underline mb-4 inline-block">
            {ja ? "← ポートフォリオに戻る" : zh ? "← 返回作品集" : es ? "← Volver al portafolio" : fr ? "← Retour au portfolio" : de ? "← Zurück zum Portfolio" : it ? "← Torna al portfolio" : pt ? "← Voltar ao portfólio" : nl ? "← Terug naar portfolio" : ko ? "← 포트폴리오로 돌아가기" : ar ? "العودة إلى معرض الأعمال →" : hu ? "← Vissza a portfólióhoz" : ro ? "← Înapoi la portofoliu" : sk ? "← Späť na portfólio" : bg ? "← Назад към портфолиото" : hr ? "← Natrag na portfelj" : sl ? "← Nazaj na portfelj" : lt ? "← Atgal į portfelį" : lv ? "← Atpakaļ uz portfeli" : no ? "← Tilbake til portfolioen" : fi ? "← Takaisin portfolioon" : da ? "← Tilbage til portfolien" : sv ? "← Tillbaka till portfolion" : pl ? "← Wróć do portfolio" : tr ? "← Portföye Dön" : ru ? "← Назад к портфолио" : "← Back to Portfolio"}
          </Link>
          <h1 className="text-4xl font-bold mb-2">
            {(ja || zh) ? album.name_ja || album.name_en : album.name_en}
          </h1>
          {((ja || zh) ? album.description_ja || album.description_en : album.description_en) && (
            <p className="text-gray-600">{(ja || zh) ? album.description_ja || album.description_en : album.description_en}</p>
          )}
        </div>

        {portfolioList.length === 0 ? (
          <p className="text-gray-500">{ja ? "このアルバムに作品はありません。" : zh ? "该相册暂无作品。" : es ? "No hay obras en este álbum." : fr ? "Aucune œuvre dans cet album." : de ? "Keine Werke in diesem Album." : it ? "Nessuna opera in questo album." : pt ? "Nenhuma obra neste álbum." : nl ? "Geen werken in dit album." : ko ? "이 앨범에 작품이 없습니다." : ar ? "لا توجد أعمال في هذا الألبوم." : hu ? "Ebben az albumban nincsenek alkotások." : ro ? "Nu există lucrări în acest album." : sk ? "V tomto albume nie sú žiadne diela." : bg ? "В този албум няма творби." : hr ? "U ovom albumu nema radova." : sl ? "V tem albumu ni del." : lt ? "Šiame albume darbų nėra." : lv ? "Šajā albumā nav darbu." : no ? "Det er ingen verk i dette albumet." : fi ? "Tässä albumissa ei ole teoksia." : da ? "Der er ingen værker i dette album." : sv ? "Det finns inga verk i detta album." : pl ? "Brak prac w tym albumie." : tr ? "Bu albümde çalışma bulunmuyor." : ru ? "В этом альбоме нет работ." : "No works in this album."}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioList.map((work) => (
              <Link
                key={work.id}
                href={`${prefix}/portfolio/${work.id}`}
                className="border border-black/10 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white"
              >
                <div className="aspect-square bg-black/5 border-b border-black/10 overflow-hidden flex items-center justify-center text-5xl relative">
                  {work.image_url ? (
                    <img src={work.image_url} alt={(ja || zh) ? work.title_ja || work.title_en : work.title_en} className="w-full h-full object-cover" />
                  ) : (
                    <span>🎨</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{(ja || zh) ? work.title_ja || work.title_en : work.title_en}</h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}