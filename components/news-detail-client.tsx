"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import { generateImageProps } from "@/lib/seo-utils";
import type { DbNews, DbPortfolio } from "@/lib/supabase-queries";
import { ShareButtons } from "@/components/share-buttons";

export default function NewsDetailClient({ 
  newsItem, 
  embeddedPortfolio = [],
  prev,
  next
}: { 
  newsItem: DbNews;
  embeddedPortfolio?: DbPortfolio[];
  prev?: { id: string; title_en: string; title_ja?: string } | null;
  next?: { id: string; title_en: string; title_ja?: string } | null;
}) {
  const { language, localize} = useLanguage();

  if (!newsItem) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        <SiteHeader />
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">{language === "ja" ? "ニュースが見つかりません" : language === "zh" ? "未找到该新闻" : language === "es" ? "Noticia no encontrada" : language === "fr" ? "Actualité introuvable" : language === "de" ? "News nicht gefunden" : language === "it" ? "Notizia non trovata" : language === "pt" ? "Notícia não encontrada" : language === "nl" ? "Nieuws niet gevonden" : language === "ko" ? "뉴스를 찾을 수 없습니다" : language === "ar" ? "لم يتم العثور على الخبر" : language === "hu" ? "A cikk nem található" : language === "ro" ? "Articolul nu a fost găsit" : language === "sk" ? "Článok sa nenašiel" : language === "bg" ? "Статията не е намерена" : language === "hr" ? "Članak nije pronađen" : language === "sl" ? "Članka ni mogoče najti" : language === "lt" ? "Straipsnio rasti nepavyko" : language === "lv" ? "Rakstu neizdevās atrast" : language === "no" ? "Artikkelen ble ikke funnet" : language === "fi" ? "Artikkelia ei löytynyt" : language === "da" ? "Artiklen blev ikke fundet" : language === "sv" ? "Artikeln hittades inte" : language === "pl" ? "Nie znaleziono artykułu" : language === "tr" ? "Haber bulunamadı" : language === "ru" ? "Новость не найдена" : "News not found"}</h1>
            <Link href={localize("/news")} className="underline">
              {language === "ja" ? "ニュース一覧に戻る" : language === "zh" ? "返回新闻列表" : language === "es" ? "Volver a Noticias" : language === "fr" ? "Retour aux actualités" : language === "de" ? "Zurück zu den News" : language === "it" ? "Torna alle notizie" : language === "pt" ? "Voltar às notícias" : language === "nl" ? "Terug naar nieuws" : language === "ko" ? "뉴스 목록으로 돌아가기" : language === "ar" ? "العودة إلى الأخبار" : language === "hu" ? "Vissza a hírekhez" : language === "ro" ? "Înapoi la știri" : language === "sk" ? "Späť na novinky" : language === "bg" ? "Назад към новините" : language === "hr" ? "Natrag na vijesti" : language === "sl" ? "Nazaj na novice" : language === "lt" ? "Atgal į naujienas" : language === "lv" ? "Atpakaļ uz jaunumiem" : language === "no" ? "Tilbake til nyhetene" : language === "fi" ? "Takaisin uutisiin" : language === "da" ? "Tilbage til nyhederne" : language === "sv" ? "Tillbaka till nyheterna" : language === "pl" ? "Wróć do aktualności" : language === "tr" ? "Haberlere Dön" : language === "ru" ? "Назад к новостям" : "Back to News"}
            </Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const title = language !== "en" ? newsItem.title_ja || newsItem.title_en : newsItem.title_en;
  const body = (language !== "en" ? newsItem.body_ja || newsItem.body_en : newsItem.body_en) || "";

  // Helper to render body with embedded cards
  const renderBody = (text: string) => {
    if (!text) return null;
    
    const parts = text.split(/(\[portfolio:[a-f0-9-]+\])/g);
    return parts.map((part, index) => {
      const match = part.match(/\[portfolio:([a-f0-9-]+)\]/);
      if (match) {
        const id = match[1];
        const item = embeddedPortfolio.find(p => p.id === id);
        if (item) {
          return (
            <div key={index} className="my-8 border border-black/10 rounded-xl overflow-hidden bg-white shadow-sm max-w-sm mx-auto">
              <Link href={localize(`/portfolio/${item.id}`)}>
                <div className="aspect-square relative bg-black/5">
                  {item.image_url && (() => {
                        const imageProps = generateImageProps(item.image_url, item.title_en, "portfolio", undefined, language);
                        return imageProps ? (
                          <img {...imageProps} className="w-full h-full object-cover" />
                        ) : null;
                      })()}
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-sm">{item.title_en}</h4>
                  <p className="text-xs text-blue-500 mt-2 font-bold">{language === "ja" ? "作品を見る →" : language === "zh" ? "查看作品 →" : language === "es" ? "Ver la obra →" : language === "fr" ? "Voir l’œuvre →" : language === "de" ? "Werk ansehen →" : language === "it" ? "Vedi l’opera →" : language === "pt" ? "Ver a obra →" : language === "nl" ? "Werk bekijken →" : language === "ko" ? "작품 보기 →" : language === "ar" ? "عرض العمل ←" : language === "hu" ? "Alkotás megtekintése →" : language === "ro" ? "Vezi lucrarea →" : language === "sk" ? "Pozrieť dielo →" : language === "bg" ? "Виж творбата →" : language === "hr" ? "Pogledaj rad →" : language === "sl" ? "Oglej si delo →" : language === "lt" ? "Peržiūrėti darbą →" : language === "lv" ? "Skatīt darbu →" : language === "no" ? "Se verket →" : language === "fi" ? "Näytä teos →" : language === "da" ? "Vis værket →" : language === "sv" ? "Visa verket →" : language === "pl" ? "Zobacz pracę →" : language === "tr" ? "Çalışmayı Gör →" : language === "ru" ? "Смотреть работу →" : "View Artwork →"}</p>
                </div>
              </Link>
            </div>
          );
        }
      }
      return <span key={index} className="whitespace-pre-wrap">{part}</span>;
    });
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-4 py-6 md:py-12">
          <header className="mb-12 border-b border-black/10 pb-8">
            <Link href={localize("/news")} className="text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 hover:text-black transition-colors flex items-center gap-2 group mb-8">
              <span className="inline-block group-hover:-translate-x-1 rtl:group-hover:translate-x-1 rtl:-scale-x-100 transition-transform">←</span> {language === "ja" ? "ニュース一覧に戻る" : language === "zh" ? "返回新闻列表" : language === "es" ? "Volver a Noticias" : language === "fr" ? "Retour aux actualités" : language === "de" ? "Zurück zu den News" : language === "it" ? "Torna alle notizie" : language === "pt" ? "Voltar às notícias" : language === "nl" ? "Terug naar nieuws" : language === "ko" ? "뉴스 목록으로 돌아가기" : language === "ar" ? "العودة إلى الأخبار" : language === "hu" ? "Vissza a hírekhez" : language === "ro" ? "Înapoi la știri" : language === "sk" ? "Späť na novinky" : language === "bg" ? "Назад към новините" : language === "hr" ? "Natrag na vijesti" : language === "sl" ? "Nazaj na novice" : language === "lt" ? "Atgal į naujienas" : language === "lv" ? "Atpakaļ uz jaunumiem" : language === "no" ? "Tilbake til nyhetene" : language === "fi" ? "Takaisin uutisiin" : language === "da" ? "Tilbage til nyhederne" : language === "sv" ? "Tillbaka till nyheterna" : language === "pl" ? "Wróć do aktualności" : language === "tr" ? "Haberlere Dön" : language === "ru" ? "Назад к новостям" : "Back to News"}
            </Link>
            <p className="text-sm font-bold text-gray-400 mb-4">{new Date(newsItem.published_at).toLocaleDateString(language === "ja" ? "ja-JP" : language === "zh" ? "zh-CN" : language === "es" ? "es-ES" : language === "fr" ? "fr-FR" : language === "de" ? "de-DE" : language === "it" ? "it-IT" : language === "pt" ? "pt-BR" : language === "nl" ? "nl-NL" : language === "ko" ? "ko-KR" : language === "ar" ? "ar-EG" : language === "hu" ? "hu-HU" : language === "ro" ? "ro-RO" : language === "sk" ? "sk-SK" : language === "bg" ? "bg-BG" : language === "hr" ? "hr-HR" : language === "sl" ? "sl-SI" : language === "lt" ? "lt-LT" : language === "lv" ? "lv-LV" : language === "no" ? "nb-NO" : language === "fi" ? "fi-FI" : language === "da" ? "da-DK" : language === "sv" ? "sv-SE" : language === "pl" ? "pl-PL" : language === "tr" ? "tr-TR" : language === "ru" ? "ru-RU" : "en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
            <h1 className="text-2xl md:text-5xl font-black mb-6 md:mb-8 tracking-tight rtl:tracking-normaler leading-tight">{title}</h1>
            {newsItem.image_url && (
              <div className="aspect-video relative rounded-2xl md:rounded-3xl overflow-hidden bg-black/5 border border-black/10 shadow-xl">
                {(() => {
                        const imageProps = generateImageProps(newsItem.image_url, title, "news", undefined, language);
                        return imageProps ? (
                          <img {...imageProps} className="w-full h-full object-cover" />
                        ) : null;
                      })()}
              </div>
            )}
          </header>

          {language === "en" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Note: News articles are originally published in Japanese. An English version is shown where available; some articles may remain in Japanese.
            </p>
          )}
          {language === "zh" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              注：新闻文章原文为日语，中文版暂以日语原文显示。
            </p>
          )}
          {language === "es" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Nota: los artículos de noticias se publican originalmente en japonés. En la versión en español se muestran en su idioma original.
            </p>
          )}
          {language === "fr" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Remarque : les articles d’actualité sont publiés à l’origine en japonais. Dans la version française, ils sont affichés dans leur langue d’origine.
            </p>
          )}
          {language === "de" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Hinweis: Die News-Artikel werden ursprünglich auf Japanisch veröffentlicht. In der deutschen Version werden sie in ihrer Originalsprache angezeigt.
            </p>
          )}
          {language === "it" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Nota: gli articoli di notizie sono pubblicati originariamente in giapponese. Nella versione italiana vengono mostrati nella loro lingua originale.
            </p>
          )}
          {language === "pt" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Nota: os artigos de notícias são publicados originalmente em japonês. Na versão em português, são exibidos em seu idioma original.
            </p>
          )}
          {language === "nl" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Opmerking: nieuwsartikelen worden oorspronkelijk in het Japans gepubliceerd. In de Nederlandse versie worden ze in hun oorspronkelijke taal getoond.
            </p>
          )}
          {language === "ko" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              참고: 뉴스 글은 원래 일본어로 게시됩니다. 한국어 버전에서는 원문 그대로 표시됩니다.
            </p>
          )}
          {language === "ar" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              ملاحظة: تُنشر مقالات الأخبار أصلًا باليابانية. في النسخة العربية تظهر كما هي في لغتها الأصلية.
            </p>
          )}
          {language === "ru" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Примечание: новостные статьи изначально публикуются на японском языке. В русской версии они показываются в оригинале.
            </p>
          )}
          {language === "tr" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Not: Haber makaleleri başlangıçta Japonca yayımlanır. Türkçe sürümde özgün hâliyle gösterilir.
            </p>
          )}
          {language === "pl" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Uwaga: artykuły z aktualnościami są pierwotnie publikowane po japońsku. W wersji polskiej są wyświetlane w oryginale.
            </p>
          )}
          {language === "sv" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Obs: Nyhetsartiklarna publiceras ursprungligen på japanska. I den svenska versionen visas de i original.
            </p>
          )}
          {language === "fi" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Huomautus: Uutisartikkelit julkaistaan alun perin japaniksi. Suomenkielisessä versiossa ne näytetään alkuperäiskielellä.
            </p>
          )}
          {language === "da" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Bemærk: Nyhedsartiklerne udgives oprindeligt på japansk. I den danske version vises de i original.
            </p>
          )}
          {language === "hu" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Megjegyzés: A hírcikkek eredetileg japánul jelennek meg. A magyar változatban eredeti nyelvükön láthatók.
            </p>
          )}
          {language === "ro" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Notă: Articolele de știri sunt publicate inițial în japoneză. În versiunea în română sunt afișate în limba originală.
            </p>
          )}
          {language === "sk" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Poznámka: Články so správami sa pôvodne zverejňujú v japončine. V slovenskej verzii sa zobrazujú v pôvodnom jazyku.
            </p>
          )}
          {language === "bg" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Забележка: Статиите с новини се публикуват първоначално на японски. В българската версия се показват в оригиналния си език.
            </p>
          )}
          {language === "hr" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Napomena: Članci s vijestima izvorno se objavljuju na japanskom. U hrvatskoj verziji prikazuju se na izvornom jeziku.
            </p>
          )}
          {language === "sl" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Opomba: Članki z novicami so izvirno objavljeni v japonščini. V slovenski različici so prikazani v izvirnem jeziku.
            </p>
          )}
          {language === "lt" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Pastaba: naujienų straipsniai iš pradžių skelbiami japonų kalba. Lietuviškoje versijoje jie rodomi originalo kalba.
            </p>
          )}
          {language === "lv" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Piezīme: jaunumu raksti sākotnēji tiek publicēti japāņu valodā. Latviešu versijā tie tiek rādīti oriģinālvalodā.
            </p>
          )}
          {language === "no" && (
            <p className="mb-8 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-sm font-medium text-gray-600">
              Merk: Nyhetsartiklene publiseres opprinnelig på japansk. I den norske versjonen vises de på originalspråket.
            </p>
          )}
          <div className="prose prose-xl max-w-none text-black leading-relaxed font-medium mb-12">
            {renderBody(body)}
          </div>

          {/* Share Section */}
          <ShareButtons title={title} />

          {/* Navigation */}
          <div className="border-t border-black/10 pt-12 flex flex-col md:flex-row gap-8 justify-between items-center mb-12">
            {prev ? (
              <Link href={localize(`/news/${prev.id}`)} className="group flex-1 flex items-center gap-4 text-start w-full">
                <div className="text-4xl font-light text-gray-300 group-hover:text-black transition-colors rtl:-scale-x-100">←</div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400 mb-1">{language === "ja" ? "前の記事" : language === "zh" ? "上一篇" : language === "es" ? "Artículo anterior" : language === "fr" ? "Article précédent" : language === "de" ? "Vorheriger Artikel" : language === "it" ? "Articolo precedente" : language === "pt" ? "Artigo anterior" : language === "nl" ? "Vorig artikel" : language === "ko" ? "이전 글" : language === "ar" ? "المقال السابق" : language === "hu" ? "Előző cikk" : language === "ro" ? "Articolul anterior" : language === "sk" ? "Predchádzajúci článok" : language === "bg" ? "Предишна статия" : language === "hr" ? "Prethodni članak" : language === "sl" ? "Prejšnji članek" : language === "lt" ? "Ankstesnis straipsnis" : language === "lv" ? "Iepriekšējais raksts" : language === "no" ? "Forrige artikkel" : language === "fi" ? "Edellinen artikkeli" : language === "da" ? "Forrige artikel" : language === "sv" ? "Föregående artikel" : language === "pl" ? "Poprzedni artykuł" : language === "tr" ? "Önceki Haber" : language === "ru" ? "Предыдущая статья" : "Previous Story"}</p>
                  <p className="font-bold line-clamp-1">{language !== "en" ? prev.title_ja || prev.title_en : prev.title_en}</p>
                </div>
              </Link>
            ) : <div className="flex-1" />}

            {next ? (
              <Link href={localize(`/news/${next.id}`)} className="group flex-1 flex items-center gap-4 text-end justify-end w-full">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400 mb-1">{language === "ja" ? "次の記事" : language === "zh" ? "下一篇" : language === "es" ? "Artículo siguiente" : language === "fr" ? "Article suivant" : language === "de" ? "Nächster Artikel" : language === "it" ? "Articolo successivo" : language === "pt" ? "Próximo artigo" : language === "nl" ? "Volgend artikel" : language === "ko" ? "다음 글" : language === "ar" ? "المقال التالي" : language === "hu" ? "Következő cikk" : language === "ro" ? "Articolul următor" : language === "sk" ? "Nasledujúci článok" : language === "bg" ? "Следваща статия" : language === "hr" ? "Sljedeći članak" : language === "sl" ? "Naslednji članek" : language === "lt" ? "Kitas straipsnis" : language === "lv" ? "Nākamais raksts" : language === "no" ? "Neste artikkel" : language === "fi" ? "Seuraava artikkeli" : language === "da" ? "Næste artikel" : language === "sv" ? "Nästa artikel" : language === "pl" ? "Następny artykuł" : language === "tr" ? "Sonraki Haber" : language === "ru" ? "Следующая статья" : "Next Story"}</p>
                  <p className="font-bold line-clamp-1">{language !== "en" ? next.title_ja || next.title_en : next.title_en}</p>
                </div>
                <div className="text-4xl font-light text-gray-300 group-hover:text-black transition-colors rtl:-scale-x-100">→</div>
              </Link>
            ) : <div className="flex-1" />}
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
