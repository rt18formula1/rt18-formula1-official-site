import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getAlbumsByType, getNewsByAlbumId } from "@/lib/supabase-queries";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Language } from "@/lib/i18n";

export async function BacknumberWithLanguage({ album_id, language }: { album_id: string; language: Language }) {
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
  const albums = await getAlbumsByType("backnumber");
  const album = albums.find((a) => a.id === album_id);

  if (!album) {
    notFound();
  }

  const newsList = await getNewsByAlbumId(album.id);
  const childAlbums = albums.filter((item) => item.parent_id === album.id);

  const breadcrumbs: typeof albums = [];
  let cursor: (typeof album) | null = album;
  while (cursor) {
    breadcrumbs.unshift(cursor);
    const parentId: string | null = cursor.parent_id;
    cursor = parentId ? albums.find((item) => item.id === parentId) ?? null : null;
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        <header className="mb-12 border-b border-black/10 pb-12">
          <nav className="flex items-center gap-3 text-sm font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-8">
            <Link href={`${prefix}/news`} className="hover:text-black transition-colors">{ja ? "ニュース" : zh ? "新闻" : es ? "Noticias" : fr ? "Actualités" : de ? "News" : it ? "Notizie" : pt ? "Notícias" : nl ? "Nieuws" : ko ? "뉴스" : ar ? "الأخبار" : hu ? "Hírek" : ro ? "Știri" : sk ? "Novinky" : bg ? "Новини" : hr ? "Vijesti" : sl ? "Novice" : lt ? "Naujienos" : lv ? "Jaunumi" : no ? "Nyheter" : fi ? "Uutiset" : da ? "Nyheder" : sv ? "Nyheter" : pl ? "Aktualności" : tr ? "Haberler" : ru ? "Новости" : "News"}</Link>
            <span className="opacity-30">/</span>
            <Link href={`${prefix}/news`} className="hover:text-black transition-colors">{ja ? "バックナンバー" : zh ? "往期合集" : es ? "Números anteriores" : fr ? "Archives" : de ? "Archiv" : it ? "Archivio" : pt ? "Arquivo" : nl ? "Archief" : ko ? "지난 호 모음" : ar ? "الأعداد السابقة" : hu ? "Archívum" : ro ? "Arhivă" : sk ? "Archív" : bg ? "Архив" : hr ? "Arhiv" : sl ? "Arhiv" : lt ? "Archyvas" : lv ? "Arhīvs" : no ? "Arkiv" : fi ? "Arkisto" : da ? "Arkiv" : sv ? "Arkiv" : pl ? "Archiwum" : tr ? "Geçmiş Sayılar" : ru ? "Архив выпусков" : "Backnumbers"}</Link>
            {breadcrumbs.map((crumb) => (
              <div key={crumb.id} className="flex items-center gap-3">
                <span className="opacity-30">/</span>
                <Link 
                  href={`${prefix}/backnumber/${crumb.id}`} 
                  className={crumb.id === album.id ? "text-black border-b-2 border-black" : "hover:text-black transition-colors"}
                >
                  {(ja || zh) ? crumb.name_ja || crumb.name_en : crumb.name_en}
                </Link>
              </div>
            ))}
          </nav>
          
          <h1 className="text-5xl font-black mb-4 tracking-tight rtl:tracking-normaler">{(ja || zh) ? album.name_ja || album.name_en : album.name_en}</h1>
          {((ja || zh) ? album.description_ja || album.description_en : album.description_en) && (
            <p className="text-xl text-gray-500 font-medium max-w-3xl leading-relaxed">{(ja || zh) ? album.description_ja || album.description_en : album.description_en}</p>
          )}
        </header>

        <div className="space-y-20 mb-20">
          {childAlbums.length > 0 && (
            <section>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400 mb-10">{ja ? "サブコレクション" : zh ? "子合集" : es ? "Subcolecciones" : fr ? "Sous-collections" : de ? "Unterkollektionen" : it ? "Sottocollezioni" : pt ? "Subcoleções" : nl ? "Subcollecties" : ko ? "하위 컬렉션" : ar ? "المجموعات الفرعية" : hu ? "Algyűjtemények" : ro ? "Subcolecții" : sk ? "Podzbierky" : bg ? "Подколекции" : hr ? "Podzbirke" : sl ? "Podzbirke" : lt ? "Pokolėkcijos" : lv ? "Apakškolekcijas" : no ? "Undersamlinger" : fi ? "Alakokoelmat" : da ? "Undersamlinger" : sv ? "Undersamlingar" : pl ? "Podkolekcje" : tr ? "Alt Koleksiyonlar" : ru ? "Подколлекции" : "Subcollections"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {childAlbums.map((child) => (
                  <Link
                    key={child.id}
                    href={`${prefix}/backnumber/${child.id}`}
                    className="group border border-black/10 rounded-2xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className="aspect-[4/3] bg-black/5 relative overflow-hidden">
                      {child.cover_image_url ? (
                        <img 
                          src={child.cover_image_url} 
                          alt="" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">📁</div>
                      )}
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-black mb-2">{(ja || zh) ? child.name_ja || child.name_en : child.name_en}</h3>
                      <p className="text-sm text-gray-500 font-medium line-clamp-2">{(ja || zh) ? child.description_ja || child.description_en : child.description_en}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400 mb-10">{ja ? "記事一覧" : zh ? "文章列表" : es ? "Artículos" : fr ? "Articles" : de ? "Artikel" : it ? "Articoli" : pt ? "Artigos" : nl ? "Artikelen" : ko ? "게시글" : ar ? "المقالات" : hu ? "Cikkek" : ro ? "Articole" : sk ? "Články" : bg ? "Статии" : hr ? "Članci" : sl ? "Članki" : lt ? "Straipsniai" : lv ? "Raksti" : no ? "Artikler" : fi ? "Artikkelit" : da ? "Artikler" : sv ? "Artiklar" : pl ? "Artykuły" : tr ? "Makaleler" : ru ? "Статьи" : "Articles"}</h2>
            <div className="grid grid-cols-1 gap-8">
              {newsList.length === 0 ? (
                <p className="text-gray-400 font-bold italic">{ja ? "このコレクションに記事はありません。" : zh ? "该合集中暂无文章。" : es ? "No se han encontrado artículos en esta colección." : fr ? "Aucun article trouvé dans cette collection." : de ? "Keine Artikel in dieser Kollektion gefunden." : it ? "Nessun articolo trovato in questa collezione." : pt ? "Nenhum artigo encontrado nesta coleção." : nl ? "Geen artikelen gevonden in deze collectie." : ko ? "이 컬렉션에 게시글이 없습니다." : ar ? "لا توجد مقالات في هذه المجموعة." : hu ? "Ebben a gyűjteményben nem található cikk." : ro ? "Nu s-au găsit articole în această colecție." : sk ? "V tejto zbierke sa nenašli žiadne články." : bg ? "В тази колекция не бяха намерени статии." : hr ? "U ovoj zbirci nisu pronađeni članci." : sl ? "V tej zbirki ni člankov." : lt ? "Šioje kolekcijoje straipsnių nėra." : lv ? "Šajā kolekcijā nav rakstu." : no ? "Ingen artikler funnet i denne samlingen." : fi ? "Tästä kokoelmasta ei löytynyt artikkeleita." : da ? "Ingen artikler fundet i denne samling." : sv ? "Inga artiklar hittades i denna samling." : pl ? "Nie znaleziono artykułów w tej kolekcji." : tr ? "Bu koleksiyonda makale bulunmuyor." : ru ? "В этой коллекции статей нет." : "No articles found in this collection."}</p>
              ) : (
                newsList.map((newsItem) => (
                  <Link
                    key={newsItem.id}
                    href={`${prefix}/news/${newsItem.id}`}
                    className="group flex flex-col md:flex-row gap-8 border border-black/10 rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 p-6"
                  >
                    <div className="w-full md:w-48 aspect-video md:aspect-square bg-black/5 rounded-2xl overflow-hidden flex-shrink-0">
                      {newsItem.image_url ? (
                        <img src={newsItem.image_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">📰</div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest rtl:tracking-normal mb-3">{newsItem.published_at.split("T")[0]}</p>
                      <h3 className="text-3xl font-black mb-4 group-hover:text-blue-600 transition-colors leading-tight">{(ja || zh) ? newsItem.title_ja || newsItem.title_en : newsItem.title_en}</h3>
                      <p className="text-sm font-bold text-black group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform">{ja ? "記事を読む →" : zh ? "阅读文章 →" : es ? "Leer el artículo completo →" : fr ? "Lire l’article complet →" : de ? "Ganzen Artikel lesen →" : it ? "Leggi l’articolo completo →" : pt ? "Leia o artigo completo →" : nl ? "Lees het volledige artikel →" : ko ? "전체 글 읽기 →" : ar ? "قراءة المقال كاملًا ←" : hu ? "Teljes cikk elolvasása →" : ro ? "Citește articolul complet →" : sk ? "Prečítať celý článok →" : bg ? "Прочети цялата статия →" : hr ? "Pročitaj cijeli članak →" : sl ? "Preberi celoten članek →" : lt ? "Skaityti visą straipsnį →" : lv ? "Lasīt visu rakstu →" : no ? "Les hele artikkelen →" : fi ? "Lue koko artikkeli →" : da ? "Læs hele artiklen →" : sv ? "Läs hela artikeln →" : pl ? "Czytaj cały artykuł →" : tr ? "Makalenin tamamını oku →" : ru ? "Читать статью полностью →" : "Read full article →"}</p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
