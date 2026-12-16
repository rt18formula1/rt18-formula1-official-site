"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import type { DbNews, DbAlbum } from "@/lib/supabase-queries";

export default function NewsPageClient({ 
  news, 
  albums,
  mapping = [] 
}: { 
  news: DbNews[]; 
  albums: DbAlbum[];
  mapping?: { news_id: string; album_id: string }[];
}) {
  const { language, localize} = useLanguage();
  const [activeTab, setActiveTab] = useState<"news" | "backnumbers">("news");

  // Root albums for backnumbers
  const rootAlbums = albums.filter(a => a.type === "backnumber" && !a.parent_id);
  
  // News not in any album (Recent News)
  const albumNewsIds = new Set(mapping.map(m => m.news_id));
  const recentNews = [...news]
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
    .filter(n => !albumNewsIds.has(n.id));

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <div className="flex-1">
        <header className="bg-white border-b border-black/10 py-10 md:py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-8xl font-black tracking-tight rtl:tracking-normaler mb-4 uppercase">News</h1>
            <div className="h-2 w-16 md:w-24 bg-black mb-4 md:mb-8" />
            <p className="text-base md:text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
              {language === "ja" ? "F1のセッション結果、レース分析、パドックの最新情報をお届けします。" : language === "zh" ? "为您带来 F1 各环节赛果、赛事分析与围场最新动态。" : language === "es" ? "Mantente al día con los últimos resultados de las sesiones de F1, análisis de carreras e historias del paddock." : language === "fr" ? "Restez informé des derniers résultats des sessions de F1, des analyses de course et des histoires du paddock." : language === "de" ? "Bleiben Sie auf dem Laufenden über die neuesten F1-Session-Ergebnisse, Rennanalysen und Geschichten aus dem Fahrerlager." : language === "it" ? "Resta aggiornato sugli ultimi risultati delle sessioni di F1, sulle analisi delle gare e sulle storie dal paddock." : language === "pt" ? "Fique por dentro dos últimos resultados das sessões de F1, das análises das corridas e das histórias do paddock." : language === "nl" ? "Blijf op de hoogte van de laatste F1-sessieresultaten, raceanalyses en verhalen uit de paddock." : language === "ko" ? "최신 F1 세션 결과와 레이스 분석, 패독 소식을 전해 드립니다." : language === "ar" ? "ابقَ على اطلاع بأحدث نتائج حصص F1 وتحليلات السباقات وأخبار منطقة الصيانة." : language === "hu" ? "Kövesd az F1-edzések és időmérők legfrissebb eredményeit, a futamelemzéseket és a boxutcai történeteket." : language === "ro" ? "Urmărește cele mai noi rezultate ale antrenamentelor și calificărilor F1, analizele curselor și poveștile din paddock." : language === "sk" ? "Sleduj najnovšie výsledky tréningov a kvalifikácií F1, analýzy pretekov a príbehy z paddocku." : language === "bg" ? "Следи най-новите резултати от тренировки и квалификации във F1, анализи на състезания и истории от падока." : language === "hr" ? "Prati najnovije rezultate treninga i kvalifikacija u F1, analize utrka i priče iz paddocka." : language === "sl" ? "Spremljaj najnovejše rezultate treningov in kvalifikacij v F1, analize dirk in zgodbe iz paddocka." : language === "lt" ? "Sek naujausius F1 treniruočių ir kvalifikacijos rezultatus, lenktynių analizes ir istorijas iš paddocko." : language === "lv" ? "Seko jaunākajiem F1 treniņu un kvalifikācijas rezultātiem, sacīkšu analīzēm un stāstiem no padoka." : language === "no" ? "Hold deg oppdatert på de nyeste resultatene fra F1-treninger og kvalifiseringer, løpsanalyser og historier fra pitlane." : language === "fi" ? "Pysy ajan tasalla uusimmista F1-harjoitusten ja aika-ajojen tuloksista, kilpailuanalyyseistä ja varikkotarinoista." : language === "da" ? "Hold dig opdateret med de seneste F1-sessionsresultater, løbsanalyser og historier fra pitten." : language === "sv" ? "Håll dig uppdaterad med de senaste F1-sessionsresultaten, lopanalyserna och berättelserna från depån." : language === "pl" ? "Bądź na bieżąco z najnowszymi wynikami sesji F1, analizami wyścigów i historiami z padoku." : language === "tr" ? "En son F1 seans sonuçlarını, yarış analizlerini ve padok hikâyelerini takip edin." : language === "ru" ? "Следите за последними результатами сессий F1, анализом гонок и историями из паддока." : "Stay updated with the latest F1 session results, race analysis, and paddock stories."}
            </p>
            
            {/* Tab Navigation */}
            <div className="flex border-b border-black/10 mt-8">
              <button
                onClick={() => setActiveTab("news")}
                className={`px-6 py-3 text-sm font-black uppercase tracking-widest rtl:tracking-normal transition-colors border-b-2 ${
                  activeTab === "news"
                    ? "text-black border-black"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                <span>{language === "ja" ? "最新ニュース" : language === "zh" ? "最新新闻" : language === "es" ? "Últimas noticias" : language === "fr" ? "Dernières actualités" : language === "de" ? "Neueste News" : language === "it" ? "Ultime notizie" : language === "pt" ? "Últimas notícias" : language === "nl" ? "Laatste nieuws" : language === "ko" ? "최신 뉴스" : language === "ar" ? "أحدث الأخبار" : language === "hu" ? "Legfrissebb hírek" : language === "ro" ? "Ultimele știri" : language === "sk" ? "Najnovšie správy" : language === "bg" ? "Последни новини" : language === "hr" ? "Najnovije vijesti" : language === "sl" ? "Najnovejše novice" : language === "lt" ? "Naujausios naujienos" : language === "lv" ? "Jaunākie jaunumi" : language === "no" ? "Siste nyheter" : language === "fi" ? "Uusimmat uutiset" : language === "da" ? "Seneste nyheder" : language === "sv" ? "Senaste nyheterna" : language === "pl" ? "Najnowsze aktualności" : language === "tr" ? "Son Haberler" : language === "ru" ? "Последние новости" : "Latest News"}</span>{recentNews.length > 0 && <span className="ms-2 text-[10px] bg-black text-white rounded-full px-2 py-0.5">{recentNews.length}</span>}
              </button>
              <button
                onClick={() => setActiveTab("backnumbers")}
                className={`px-6 py-3 text-sm font-black uppercase tracking-widest rtl:tracking-normal transition-colors border-b-2 ${
                  activeTab === "backnumbers"
                    ? "text-black border-black"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                <span>{language === "ja" ? "バックナンバー" : language === "zh" ? "往期合集" : language === "es" ? "Números anteriores" : language === "fr" ? "Archives" : language === "de" ? "Archiv" : language === "it" ? "Archivio" : language === "pt" ? "Arquivo" : language === "nl" ? "Archief" : language === "ko" ? "지난 호 모음" : language === "ar" ? "الأعداد السابقة" : language === "hu" ? "Archívum" : language === "ro" ? "Arhivă" : language === "sk" ? "Archív" : language === "bg" ? "Архив" : language === "hr" ? "Arhiv" : language === "sl" ? "Arhiv" : language === "lt" ? "Archyvas" : language === "lv" ? "Arhīvs" : language === "no" ? "Arkiv" : language === "fi" ? "Arkisto" : language === "da" ? "Arkiv" : language === "sv" ? "Arkiv" : language === "pl" ? "Archiwum" : language === "tr" ? "Geçmiş Sayılar" : language === "ru" ? "Архив выпусков" : "Backnumbers"}</span>{rootAlbums.length > 0 && <span className="ms-2 text-[10px] bg-black/10 text-gray-500 rounded-full px-2 py-0.5">{rootAlbums.length}</span>}
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-20">
          {/* News Tab Content */}
          {activeTab === "news" && (
            <section>
              <h2 className="text-xs font-black uppercase tracking-[0.3em] rtl:tracking-normal text-gray-400 mb-12 flex items-center gap-4">
                {language === "ja" ? "最新ニュース" : language === "zh" ? "最新新闻" : language === "es" ? "Últimas novedades" : language === "fr" ? "Dernières nouvelles" : language === "de" ? "Neueste Meldungen" : language === "it" ? "Ultimi aggiornamenti" : language === "pt" ? "Últimas atualizações" : language === "nl" ? "Laatste updates" : language === "ko" ? "최신 소식" : language === "ar" ? "آخر المستجدات" : language === "hu" ? "Legfrissebb frissítések" : language === "ro" ? "Ultimele actualizări" : language === "sk" ? "Najnovšie aktualizácie" : language === "bg" ? "Последни актуализации" : language === "hr" ? "Najnovija ažuriranja" : language === "sl" ? "Najnovejše posodobitve" : language === "lt" ? "Naujausi atnaujinimai" : language === "lv" ? "Jaunākie atjauninājumi" : language === "no" ? "Siste oppdateringer" : language === "fi" ? "Viimeisimmät päivitykset" : language === "da" ? "Seneste opdateringer" : language === "sv" ? "Senaste uppdateringarna" : language === "pl" ? "Najnowsze aktualizacje" : language === "tr" ? "Son Güncellemeler" : language === "ru" ? "Последние обновления" : "Latest Updates"} <div className="h-px flex-1 bg-black/5" />
              </h2>
              <div className="grid grid-cols-1 gap-8">
                {recentNews.length > 0 ? (
                  recentNews.map((item) => (
                    <Link
                      key={item.id}
                      href={localize(`/news/${item.id}`)}
                      className="group flex flex-col md:flex-row gap-4 md:gap-10 border border-black/10 rounded-2xl md:rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 p-4 md:p-8"
                    >
                      <div className="w-full md:w-64 aspect-video bg-black/5 rounded-2xl overflow-hidden flex-shrink-0">
                        {item.image_url ? (
                          <img src={item.image_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-6xl">�</div>
                        )}
                      </div>
                      <div className="flex flex-col justify-center">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest rtl:tracking-normal mb-4">
                          {new Date(item.published_at).toLocaleDateString(language === "ja" ? "ja-JP" : language === "zh" ? "zh-CN" : language === "es" ? "es-ES" : language === "fr" ? "fr-FR" : language === "de" ? "de-DE" : language === "it" ? "it-IT" : language === "pt" ? "pt-BR" : language === "nl" ? "nl-NL" : language === "ko" ? "ko-KR" : language === "ar" ? "ar-EG" : language === "hu" ? "hu-HU" : language === "ro" ? "ro-RO" : language === "sk" ? "sk-SK" : language === "bg" ? "bg-BG" : language === "hr" ? "hr-HR" : language === "sl" ? "sl-SI" : language === "lt" ? "lt-LT" : language === "lv" ? "lv-LV" : language === "no" ? "nb-NO" : language === "fi" ? "fi-FI" : language === "da" ? "da-DK" : language === "sv" ? "sv-SE" : language === "pl" ? "pl-PL" : language === "tr" ? "tr-TR" : language === "ru" ? "ru-RU" : "en-US", { year: "numeric", month: "short", day: "numeric" })}
                        </p>
                        <h3 className="text-xl md:text-4xl font-black mb-3 md:mb-6 group-hover:text-blue-600 transition-colors leading-tight tracking-tight rtl:tracking-normal">
                          {language !== "en" ? item.title_ja || item.title_en : item.title_en}
                        </h3>
                        <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest rtl:tracking-normal group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform">
                          {language === "ja" ? "記事を読む" : language === "zh" ? "阅读文章" : language === "es" ? "Leer artículo" : language === "fr" ? "Lire l’article" : language === "de" ? "Artikel lesen" : language === "it" ? "Leggi l’articolo" : language === "pt" ? "Leia o artigo" : language === "nl" ? "Artikel lezen" : language === "ko" ? "글 읽기" : language === "ar" ? "قراءة المقال" : language === "hu" ? "Cikk elolvasása" : language === "ro" ? "Citește articolul" : language === "sk" ? "Prečítať článok" : language === "bg" ? "Прочети статията" : language === "hr" ? "Pročitaj članak" : language === "sl" ? "Preberi članek" : language === "lt" ? "Skaityti straipsnį" : language === "lv" ? "Lasīt rakstu" : language === "no" ? "Les artikkelen" : language === "fi" ? "Lue artikkeli" : language === "da" ? "Læs artiklen" : language === "sv" ? "Läs artikeln" : language === "pl" ? "Czytaj artykuł" : language === "tr" ? "Haberi Oku" : language === "ru" ? "Читать статью" : "Read Article"} <span>→</span>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="text-center py-20 text-gray-400 font-bold italic">
                    {language === "ja" ? "最新ニュースが見つかりません" : language === "zh" ? "未找到最新新闻" : language === "es" ? "No se han encontrado noticias recientes" : language === "fr" ? "Aucune actualité récente trouvée" : language === "de" ? "Keine aktuellen News gefunden" : language === "it" ? "Nessuna notizia recente trovata" : language === "pt" ? "Nenhuma notícia recente encontrada" : language === "nl" ? "Geen recent nieuws gevonden" : language === "ko" ? "최근 뉴스를 찾을 수 없습니다" : language === "ar" ? "لم يتم العثور على أخبار حديثة" : language === "hu" ? "Nem található friss hír" : language === "ro" ? "Nu s-au găsit știri recente" : language === "sk" ? "Nenašli sa žiadne nedávne správy" : language === "bg" ? "Не бяха намерени скорошни новини" : language === "hr" ? "Nisu pronađene nedavne vijesti" : language === "sl" ? "Ni nedavnih novic" : language === "lt" ? "Naujausių naujienų nėra" : language === "lv" ? "Nav jaunāko jaunumu" : language === "no" ? "Ingen siste nyheter funnet" : language === "fi" ? "Uusimpia uutisia ei löytynyt" : language === "da" ? "Ingen seneste nyheder fundet" : language === "sv" ? "Inga senaste nyheter hittades" : language === "pl" ? "Nie znaleziono ostatnich aktualności" : language === "tr" ? "Son haber bulunamadı" : language === "ru" ? "Свежих новостей нет" : "No recent news found"}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Backnumbers Tab Content */}
          {activeTab === "backnumbers" && (
            <section>
              <h2 className="text-xs font-black uppercase tracking-[0.3em] rtl:tracking-normal text-gray-400 mb-12 flex items-center gap-4">
                <span>{language === "ja" ? "バックナンバー" : language === "zh" ? "往期合集" : language === "es" ? "Números anteriores" : language === "fr" ? "Archives" : language === "de" ? "Archiv" : language === "it" ? "Archivio" : language === "pt" ? "Arquivo" : language === "nl" ? "Archief" : language === "ko" ? "지난 호 모음" : language === "ar" ? "الأعداد السابقة" : language === "hu" ? "Archívum" : language === "ro" ? "Arhivă" : language === "sk" ? "Archív" : language === "bg" ? "Архив" : language === "hr" ? "Arhiv" : language === "sl" ? "Arhiv" : language === "lt" ? "Archyvas" : language === "lv" ? "Arhīvs" : language === "no" ? "Arkiv" : language === "fi" ? "Arkisto" : language === "da" ? "Arkiv" : language === "sv" ? "Arkiv" : language === "pl" ? "Archiwum" : language === "tr" ? "Geçmiş Sayılar" : language === "ru" ? "Архив выпусков" : "Backnumbers"}</span>{rootAlbums.length > 0 && <span className="ms-2 text-[10px] bg-black/10 text-gray-500 rounded-full px-2 py-0.5">{rootAlbums.length}</span>} <div className="h-px flex-1 bg-black/5" />
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
                {rootAlbums.map((album) => (
                  <Link
                    key={album.id}
                    href={localize(`/backnumber/${album.id}`)}
                    className="group border border-black/10 rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className="aspect-video bg-black/5 relative overflow-hidden">
                      {album.cover_image_url ? (
                        <img 
                          src={album.cover_image_url} 
                          alt="" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">�</div>
                      )}
                    </div>
                    <div className="p-4 md:p-8">
                      <h3 className="text-lg md:text-2xl font-black mb-2 md:mb-3">
                        {(language === "ja" || language === "zh") ? album.name_ja || album.name_en : album.name_en}
                      </h3>
                      <p className="text-sm text-gray-500 font-medium leading-relaxed line-clamp-2">
                        {(language === "ja" || language === "zh") ? album.description_ja || album.description_en : album.description_en}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              {rootAlbums.length === 0 && (
                <p className="text-center py-20 text-gray-400 font-bold italic">
                  {language === "ja" ? "バックナンバーが見つかりません" : language === "zh" ? "未找到往期合集" : language === "es" ? "No se han encontrado números anteriores" : language === "fr" ? "Aucune archive trouvée" : language === "de" ? "Kein Archiv gefunden" : language === "it" ? "Nessun archivio trovato" : language === "pt" ? "Nenhum arquivo encontrado" : language === "nl" ? "Geen archief gevonden" : language === "ko" ? "지난 호 모음을 찾을 수 없습니다" : language === "ar" ? "لم يتم العثور على أعداد سابقة" : language === "hu" ? "Nem található archív szám" : language === "ro" ? "Nu s-a găsit niciun număr de arhivă" : language === "sk" ? "Nenašlo sa žiadne archívne číslo" : language === "bg" ? "Не беше намерен архивен брой" : language === "hr" ? "Arhivski broj nije pronađen" : language === "sl" ? "Arhivske številke ni mogoče najti" : language === "lt" ? "Archyvo numerio rasti nepavyko" : language === "lv" ? "Arhīva numuru neizdevās atrast" : language === "no" ? "Ingen arkivutgaver funnet" : language === "fi" ? "Arkistojulkaisuja ei löytynyt" : language === "da" ? "Ingen arkivudgaver fundet" : language === "sv" ? "Inga arkivutgåvor hittades" : language === "pl" ? "Nie znaleziono archiwalnych wydań" : language === "tr" ? "Geçmiş sayı bulunamadı" : language === "ru" ? "Архивных выпусков не найдено" : "No backnumbers found"}
                </p>
              )}
            </section>
          )}
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
