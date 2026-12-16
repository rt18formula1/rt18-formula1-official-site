"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useLanguage } from "@/components/providers/language-provider";
import { linktreeLinks, snsLinks } from "@/lib/content";
import { generateImageProps } from "@/lib/seo-utils";
import type { DbNews, DbPortfolio, DbEvent } from "@/lib/supabase-queries";

export default function HomeClient({ 
  news, 
  portfolio,
  events = []
}: { 
  news: DbNews[]; 
  portfolio: DbPortfolio[];
  events?: DbEvent[];
}) {
  const { language, t, localize} = useLanguage();
  const [selectedEvent, setSelectedEvent] = useState<DbEvent | null>(null);

  const heroText =
    language === "ja"
      ? "このアカウントは #rt18_formula1 が制作したF1イラストとニュースを投稿しています。フォロー・いいね・リポスト・シェアしていただけると嬉しいです。" : language === "zh" ? "本账号发布 #rt18_formula1 创作的 F1 插画与新闻。欢迎关注、点赞、转发与分享！"
      : language === "es" ? "Esta cuenta publica ilustraciones y noticias de F1 creadas por #rt18_formula1. ¡Nos encantaría que nos siguieras y dieras me gusta, republicaras y compartieras!" : language === "fr" ? "Ce compte publie des illustrations et des actualités F1 créées par #rt18_formula1. Nous serions ravis que vous nous suiviez, aimiez, repartagiez et partagiez nos publications !" : language === "de" ? "Dieser Account veröffentlicht F1-Illustrationen und News von #rt18_formula1. Wir würden uns freuen, wenn Sie uns folgen, unsere Beiträge liken, reposten und teilen!" : language === "it" ? "Questo account pubblica illustrazioni e notizie di F1 di #rt18_formula1. Saremmo felici se ci seguissi e mettessi mi piace, ripubblicassi e condividessi i nostri post!" : language === "pt" ? "Esta conta publica ilustrações e notícias de F1 de #rt18_formula1. Ficaríamos felizes se você nos seguisse e curtisse, republicasse e compartilhasse nossos posts!" : language === "nl" ? "Dit account plaatst F1-illustraties en nieuws van #rt18_formula1. We zouden het leuk vinden als je ons volgt en onze posts liket, repost en deelt!" : language === "ko" ? "이 계정에서는 #rt18_formula1이 제작한 F1 일러스트와 뉴스를 게시합니다. 팔로우와 좋아요, 리포스트, 공유해 주시면 감사하겠습니다!" : language === "ar" ? "ينشر هذا الحساب رسومات F1 وأخبارًا من إعداد #rt18_formula1. يسعدنا أن تتابعنا وتعجب بمنشوراتنا وتعيد نشرها وتشاركها!" : language === "hu" ? "Ez a fiók a #rt18_formula1 által készített F1-illusztrációkat és híreket tesz közzé. Örülnénk, ha követnél, kedvelnél, újra megosztanál és továbbosztanál!" : language === "ro" ? "Acest cont publică ilustrații și știri F1 create de #rt18_formula1. Ne-ar bucura să ne urmărești, să ne dai like, să redistribui și să partajezi!" : language === "sk" ? "Tento účet zverejňuje ilustrácie a novinky F1 od #rt18_formula1. Budeme radi, ak nás budeš sledovať, dáš nám like, budeš zdieľať a preposielať naše príspevky!" : language === "bg" ? "Този акаунт публикува илюстрации и новини за F1 от #rt18_formula1. Ще се радваме да ни следваш, да харесваш, споделяш и препубликуваш публикациите ни!" : language === "hr" ? "Ovaj račun objavljuje ilustracije i vijesti o F1 od #rt18_formula1. Bilo bi nam drago da nas pratiš, lajkaš, dijeliš i repostaš naše objave!" : language === "sl" ? "Ta račun objavlja ilustracije in novice o F1 od #rt18_formula1. Veseli bomo, če nas spremljaš, všečkaš, deliš in ponovno objavljaš naše objave!" : language === "lt" ? "Ši paskyra skelbia F1 iliustracijas ir naujienas iš #rt18_formula1. Būsime dėkingi, jei mus seksi, pamėgsi, dalinsiesi ir perskelbsi mūsų įrašus!" : language === "lv" ? "Šis konts publicē F1 ilustrācijas un jaunumus no #rt18_formula1. Būsim pateicīgi, ja sekosi mums, atzīmēsi ar „Patīk“, dalīsies un pārpublicēsi mūsu ierakstus!" : language === "no" ? "Denne kontoen publiserer F1-illustrasjoner og nyheter laget av #rt18_formula1. Vi blir glade om du følger, liker, deler på nytt og deler videre!" : language === "fi" ? "Tämä tili julkaisee #rt18_formula1:n tekemiä F1-kuvituksia ja uutisia. Iloitsemme, jos seuraat, tykkäät, jaat uudelleen ja jaat eteenpäin!" : language === "da" ? "Denne konto udgiver F1-illustrationer og nyheder skabt af #rt18_formula1. Vi bliver glade, hvis du følger, liker, reposter og deler!" : language === "sv" ? "Detta konto publicerar F1-illustrationer och nyheter skapade av #rt18_formula1. Vi blir glada om du följer, gillar, repostar och delar!" : language === "pl" ? "To konto publikuje ilustracje i aktualności F1 tworzone przez #rt18_formula1. Będzie nam miło, jeśli zaobserwujesz, polubisz, udostępnisz dalej i podzielisz się nimi!" : language === "tr" ? "Bu hesap, #rt18_formula1 tarafından hazırlanan Formula 1 illüstrasyonlarını ve haberlerini paylaşır. Takip etmeniz, beğenmeniz, yeniden paylaşmanız ve paylaşmanız bizi mutlu eder!" : language === "ru" ? "Этот аккаунт публикует иллюстрации и новости Формулы-1, созданные #rt18_formula1. Будем рады подпискам, лайкам, репостам и публикациям!" : "This account posts F1 illustrations and news created by #rt18_formula1. We would be happy if you followed, liked, reposted, and shared!";

  const profileText =
    language === "ja"
      ? "F1ファンアート、イラスト、最新のF1ニュースをチェックしてください。rt18_formula1は、象徴的なF1の瞬間、ドライバー、マシンを題材にした作品で、F1の世界観に浸れるビジュアルコンテンツを制作しています。" : language === "zh" ? "欢迎欣赏 F1 同人插画与最新 F1 新闻。rt18_formula1 以 F1 的经典瞬间、车手与赛车为题材创作作品，带您沉浸于 Formula 1 的世界。"
      : language === "es" ? "Descubre fan art e ilustraciones de F1 y las últimas noticias de la Fórmula 1. rt18_formula1 crea contenido visual para sumergirte en el mundo de la Fórmula 1, con obras de momentos, pilotos y coches icónicos de la F1. Sigue y comparte cada día las últimas noticias, los resultados de las sesiones y las ilustraciones." : language === "fr" ? "Découvrez du fan art et des illustrations F1 ainsi que les dernières actualités de la Formule 1. rt18_formula1 crée du contenu visuel pour vous plonger dans l’univers de la Formule 1, avec des œuvres représentant des moments, des pilotes et des voitures emblématiques de la F1. Suivez et partagez chaque jour les dernières actualités, les résultats des sessions et les illustrations." : language === "de" ? "Entdecken Sie F1-Fanart und Illustrationen sowie die neuesten Nachrichten aus der Formel 1. rt18_formula1 erstellt visuelle Inhalte, die Sie in die Welt der Formel 1 eintauchen lassen – mit Werken zu ikonischen Momenten, Fahrern und Autos der F1. Folgen und teilen Sie jeden Tag die neuesten Nachrichten, Session-Ergebnisse und Illustrationen." : language === "it" ? "Scopri fan art e illustrazioni di F1 e le ultime notizie dal mondo della Formula 1. rt18_formula1 crea contenuti visivi che ti immergono nel mondo della Formula 1, con opere dedicate a momenti iconici, piloti e monoposto della F1. Segui e condividi ogni giorno le ultime notizie, i risultati delle sessioni e le illustrazioni." : language === "pt" ? "Descubra fan art e ilustrações de F1 e as últimas notícias do mundo da Fórmula 1. rt18_formula1 cria conteúdo visual que mergulha você no mundo da Fórmula 1, com obras dedicadas a momentos icônicos, pilotos e carros de F1. Siga e compartilhe todos os dias as últimas notícias, os resultados das sessões e as ilustrações." : language === "nl" ? "Ontdek F1-fanart en illustraties en het laatste nieuws uit de wereld van de Formule 1. rt18_formula1 maakt visuele content die je onderdompelt in de Formule 1, met werken over iconische momenten, coureurs en auto's. Volg en deel elke dag het laatste nieuws, sessieresultaten en illustraties." : language === "ko" ? "F1 팬아트와 일러스트, 최신 F1 뉴스를 만나 보세요. rt18_formula1은 포뮬러 1에 몰입할 수 있는 비주얼 콘텐츠를 만듭니다. 상징적인 F1의 순간과 드라이버, 머신을 담은 작품을 선보이며, 매일 최신 F1 뉴스와 세션 결과, 일러스트를 전해 드립니다." : language === "ar" ? "اكتشف رسومات معجبي F1 والرسومات وأحدث أخبار F1. يبتكر rt18_formula1 محتوى بصريًا يغمرك في عالم الفورمولا 1، مع أعمال رائعة لأبرز لحظات F1 والسائقين والسيارات. تابع وشارك أحدث أخبار F1 ونتائج الحصص والرسومات الإبداعية كل يوم." : language === "hu" ? "Fedezd fel az F1-fanartot, az illusztrációkat és a legfrissebb F1-híreket. Az rt18_formula1 olyan vizuális tartalmat készít, amellyel elmerülhetsz a Forma–1 világában: ikonikus F1-pillanatok, versenyzők és autók igényes alkotásait. Kövesd és oszd meg nap mint nap a legfrissebb F1-híreket, edzés- és időmérő-eredményeket és kreatív illusztrációkat." : language === "ro" ? "Descoperă fan art F1, ilustrații și cele mai noi știri F1. rt18_formula1 creează conținut vizual care te cufundă în lumea Formulei 1: lucrări rafinate cu momente iconice F1, piloți și mașini. Urmărește și partajează zilnic cele mai noi știri F1, rezultatele antrenamentelor și calificărilor și ilustrații creative." : language === "sk" ? "Objav fan art F1, ilustrácie a najnovšie správy z F1. rt18_formula1 vytvára vizuálny obsah, ktorý ťa vtiahne do sveta Formuly 1: prepracované diela s ikonickými momentmi F1, jazdcami a autami. Sleduj a zdieľaj každý deň najnovšie správy z F1, výsledky tréningov a kvalifikácií a kreatívne ilustrácie." : language === "bg" ? "Открий фен арт и илюстрации за F1 и най-новите новини от Формула 1. rt18_formula1 създава визуално съдържание, което те потапя в света на Формула 1: детайлни творби с емблематични моменти от F1, пилоти и автомобили. Следи и споделяй всеки ден най-новите новини за F1, резултатите от тренировки и квалификации и творчески илюстрации." : language === "hr" ? "Otkrij fan art i ilustracije F1 i najnovije vijesti iz Formule 1. rt18_formula1 stvara vizualni sadržaj koji te uranja u svijet Formule 1: detaljne radove s ikoničnim trenucima F1, vozačima i automobilima. Prati i dijeli svaki dan najnovije vijesti o F1, rezultate treninga i kvalifikacija i kreativne ilustracije." : language === "sl" ? "Odkrij fan art in ilustracije F1 ter najnovejše novice iz Formule 1. rt18_formula1 ustvarja vizualne vsebine, ki te potopijo v svet Formule 1: podrobna dela z ikoničnimi trenutki F1, dirkači in avtomobili. Vsak dan spremljaj in deli najnovejše novice o F1, rezultate treningov in kvalifikacij ter ustvarjalne ilustracije." : language === "lt" ? "Atrask F1 fanų kūrybą ir iliustracijas bei naujausias Formulės 1 naujienas. rt18_formula1 kuria vizualinį turinį, panardinantį į Formulės 1 pasaulį: detalius darbus su ikoniškais F1 momentais, lenktynininkais ir automobiliais. Kasdien sek ir dalinkis naujausiomis F1 naujienomis, treniruočių ir kvalifikacijos rezultatais bei kūrybinėmis iliustracijomis." : language === "lv" ? "Atklāj F1 fanu mākslu un ilustrācijas, kā arī jaunākos Formulas 1 jaunumus. rt18_formula1 rada vizuālu saturu, kas ieved Formulas 1 pasaulē: detalizētus darbus ar ikoniskajiem F1 mirkļiem, pilotiem un automašīnām. Katru dienu seko jaunākajiem F1 jaunumiem, treniņu un kvalifikācijas rezultātiem un radošajām ilustrācijām un dalies ar tiem." : language === "no" ? "Utforsk F1-fanart, illustrasjoner og de nyeste F1-nyhetene. rt18_formula1 lager visuelt innhold som lar deg fordype deg i Formel 1: polerte verk av ikoniske F1-øyeblikk, førere og biler. Følg og del de nyeste F1-nyhetene, trenings- og kvalifiseringsresultater og kreative illustrasjoner hver dag." : language === "fi" ? "Tutustu F1-fanitaiteeseen, kuvituksiin ja uusimpiin F1-uutisiin. rt18_formula1 luo visuaalista sisältöä, jonka avulla voit uppoutua Formula 1:een: viimeisteltyjä teoksia ikonisista F1-hetkistä, kuljettajista ja autoista. Seuraa ja jaa uusimmat F1-uutiset, harjoitus- ja aika-ajotulokset sekä luovat kuvitukset joka päivä." : language === "da" ? "Oplev F1-fanart, illustrationer og de seneste F1-nyheder. rt18_formula1 skaber visuelt indhold, der lader dig fordybe dig i Formel 1: gennemarbejdede værker med ikoniske F1-øjeblikke, kørere og biler. Følg og del de seneste F1-nyheder, sessionsresultater og kreative illustrationer hver dag." : language === "sv" ? "Upptäck F1-fanart, illustrationer och de senaste F1-nyheterna. rt18_formula1 skapar visuellt innehåll som låter dig fördjupa dig i Formel 1: genomarbetade verk med ikoniska F1-ögonblick, förare och bilar. Följ och dela de senaste F1-nyheterna, sessionsresultaten och kreativa illustrationerna varje dag." : language === "pl" ? "Zobacz fan arty F1, ilustracje i najnowsze wiadomości o F1. rt18_formula1 tworzy treści wizualne, które zanurzają w świecie Formuły 1: dopracowane prace przedstawiające kultowe momenty F1, kierowców i samochody. Śledź i udostępniaj najnowsze wiadomości o F1, wyniki sesji i kreatywne ilustracje każdego dnia." : language === "tr" ? "Formula 1 hayran çizimlerine, illüstrasyonlara ve en son F1 haberlerine göz atın. rt18_formula1, sizi Formula 1 dünyasına çeken görsel içerikler üretir: ikonik F1 anlarını, pilotları ve araçları konu alan özenli çalışmalar. En son F1 haberlerini, seans sonuçlarını ve yaratıcı illüstrasyonları her gün takip edin ve paylaşın." : language === "ru" ? "Смотрите фан-арт и иллюстрации Формулы-1, а также последние новости F1. rt18_formula1 создаёт визуальный контент, погружающий в мир Формулы-1: изысканные работы о знаковых моментах, пилотах и болидах. Следите за последними новостями F1, результатами сессий и творческими иллюстрациями каждый день и делитесь ими." : "Check out F1 fan art, illustrations, and the latest F1 news. rt18_formula1 creates visual content to immerse you in Formula 1. Featuring exquisite artwork of iconic F1 moments, drivers, and cars. Follow and share the latest F1 news, session results, and creative illustrations every day.";

  const homeNews = [...news]
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
    .slice(0, 3);
  
  // Always show latest portfolio items (not albums)
  const displayWorks = portfolio.slice(0, 9);

  // Portfolio carousel state - always use portfolio items
  const carouselItems = displayWorks.map(w => ({ 
    id: w.id, 
    href: localize(`/portfolio/${w.id}`), 
    imageUrl: w.image_url, 
    title: (language === "ja" || language === "zh") ? w.title_ja || w.title_en : w.title_en, 
    sub: "" 
  }));

  const [carouselIndex, setCarouselIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (carouselItems.length <= 1) return;
    timerRef.current = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % carouselItems.length);
    }, 5000);
  }, [carouselItems.length]);

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTimer]);

  const goTo = (idx: number) => {
    setCarouselIndex(idx);
    startTimer();
  };
  const goPrev = () => goTo((carouselIndex - 1 + carouselItems.length) % carouselItems.length);
  const goNext = () => goTo((carouselIndex + 1) % carouselItems.length);

  return (
    <div className="min-h-screen bg-white flex flex-col text-black">
      <SiteHeader />
      <main className="flex-1">
        <section id="top" className="py-12 md:py-24 text-center bg-white">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-4 md:mb-6 tracking-tight rtl:tracking-normaler px-4">rt18_formula1</h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto px-4 mb-6 md:mb-8 text-gray-600 font-medium">{heroText}</p>
        </section>
        
        <div className="h-px bg-black/10" />

        {/* News Section - 3 items */}
        <section id="news" className="pt-6 md:pt-8 pb-12 md:pb-20 border-b border-black/10">
          <div className="container mx-auto px-4">
            <div className="sticky top-[73px] z-10 bg-white/95 backdrop-blur-sm py-3 md:py-4 mb-4 md:mb-6 border-b border-black flex items-end justify-between">
              <h2 className="text-2xl md:text-4xl font-black tracking-tight rtl:tracking-normaler">{t("newsSection")}</h2>
              <Link href={localize("/news")} className="text-xs md:text-sm font-black uppercase tracking-widest rtl:tracking-normal hover:text-blue-600 transition-colors flex items-center gap-2">
                {t("newsMore")}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
              {homeNews.map((item) => (
                <Link
                  key={item.id}
                  href={localize(`/news/${item.id}`)}
                  className="group bg-white border border-black/10 rounded-2xl overflow-hidden hover:shadow-2xl transition-all block"
                >
                  <div className="w-full bg-black/5 border-b border-black/10 aspect-video relative overflow-hidden">
                    {item.image_url ? (() => {
                        const imageProps = generateImageProps(item.image_url, language !== "en" ? item.title_ja || item.title_en : item.title_en, "news", undefined, language);
                        return imageProps ? (
                          <img 
                            {...imageProps}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          />
                        ) : null;
                      })() : (
                      <div className="w-full h-full flex items-center justify-center text-4xl md:text-6xl">📰</div>
                    )}
                  </div>
                  <div className="p-4 md:p-6">
                    <p className="text-xs font-bold mb-2 md:mb-3 text-gray-400 uppercase tracking-widest rtl:tracking-normal">{item.published_at.split('T')[0]}</p>
                    <h3 className="text-base md:text-xl font-black line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {language !== "en" ? item.title_ja || item.title_en : item.title_en}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section - Carousel on mobile, grid on desktop */}
        <section id="portfolio" className="pt-6 md:pt-8 pb-12 md:pb-20 border-b border-black/10 bg-gray-50/30">
          <div className="container mx-auto px-4">
            <div className="sticky top-[73px] z-10 bg-white/95 backdrop-blur-sm py-3 md:py-4 mb-4 md:mb-6 border-b border-black flex items-end justify-between">
              <h2 className="text-2xl md:text-4xl font-black tracking-tight rtl:tracking-normaler">{t("portfolioSection")}</h2>
              <Link href={localize("/portfolio")} className="text-xs md:text-sm font-black uppercase tracking-widest rtl:tracking-normal hover:text-blue-600 transition-colors flex items-center gap-2">
                {t("newsMore")}
              </Link>
            </div>

            {/* Mobile/Tablet: Single-column carousel with auto-slide */}
            <div className="lg:hidden">
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
                >
                  {carouselItems.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="w-full shrink-0 group border border-black/10 rounded-2xl overflow-hidden bg-white block"
                    >
                      <div className="aspect-square bg-black/5 relative overflow-hidden">
                        {item.imageUrl ? (() => {
                          const imageProps = generateImageProps(item.imageUrl, item.title, "portfolio", undefined, language);
                          return imageProps ? (
                            <img {...imageProps} className="w-full h-full object-cover" />
                          ) : null;
                        })() : (
                          <div className="w-full h-full flex items-center justify-center text-5xl">🎨</div>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-black text-lg line-clamp-2">{item.title}</h3>
                        {item.sub && <p className="text-xs font-bold text-gray-400 uppercase tracking-tight rtl:tracking-normaler mt-1">{item.sub}</p>}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              {/* Controls */}
              {carouselItems.length > 1 && (
                <div className="flex justify-center items-center gap-4 mt-4">
                  <button onClick={goPrev} aria-label="Previous"
                    className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center hover:bg-black hover:text-white transition-all text-sm font-bold">
                    &lt;
                  </button>
                  <div className="flex gap-2">
                    {carouselItems.map((_, idx) => (
                      <button key={idx} type="button" onClick={() => goTo(idx)} aria-label={`Slide ${idx + 1}`}
                        className={`w-2 h-2 rounded-full transition-all ${idx === carouselIndex ? "bg-black scale-125" : "bg-black/20"}`} />
                    ))}
                  </div>
                  <button onClick={goNext} aria-label="Next"
                    className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center hover:bg-black hover:text-white transition-all text-sm font-bold">
                    &gt;
                  </button>
                </div>
              )}
            </div>

            {/* Desktop: 3-column carousel with auto-slide */}
            <div className="hidden lg:block">
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${carouselIndex * (100/3)}%)` }}
                >
                  {carouselItems.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="w-1/3 shrink-0 group border border-black/10 rounded-2xl overflow-hidden bg-white block px-2"
                    >
                      <div className="aspect-square bg-black/5 relative overflow-hidden">
                        {item.imageUrl ? (() => {
                          const imageProps = generateImageProps(item.imageUrl, item.title, "portfolio", undefined, language);
                          return imageProps ? (
                            <img {...imageProps} className="w-full h-full object-cover" />
                          ) : null;
                        })() : (
                          <div className="w-full h-full flex items-center justify-center text-5xl">🎨</div>
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="font-black text-lg line-clamp-2">{item.title}</h3>
                        {item.sub && <p className="text-xs font-bold text-gray-400 uppercase tracking-tight rtl:tracking-normaler mt-1">{item.sub}</p>}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              {/* Controls */}
              {carouselItems.length > 1 && (
                <div className="flex justify-center items-center gap-4 mt-4">
                  <button onClick={goPrev} aria-label="Previous"
                    className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center hover:bg-black hover:text-white transition-all text-sm font-bold">
                    &lt;
                  </button>
                  <div className="flex gap-2">
                    {carouselItems.map((_, idx) => (
                      <button key={idx} type="button" onClick={() => goTo(idx)} aria-label={`Slide ${idx + 1}`}
                        className={`w-2 h-2 rounded-full transition-all ${idx === carouselIndex ? "bg-black scale-125" : "bg-black/20"}`} />
                    ))}
                  </div>
                  <button onClick={goNext} aria-label="Next"
                    className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center hover:bg-black hover:text-white transition-all text-sm font-bold">
                    &gt;
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Calendar Section */}
        <section id="calendar" className="pt-6 md:pt-8 pb-12 md:pb-20 border-b border-black/10">
          <div className="container mx-auto px-4">
            <div className="sticky top-[73px] z-10 bg-white/95 backdrop-blur-sm py-3 md:py-4 mb-4 md:mb-6 border-b border-black flex items-end justify-between">
              <h2 className="text-2xl md:text-4xl font-black tracking-tight rtl:tracking-normaler">{t("navCalendar")}</h2>
              <Link href={localize("/calendar")} className="text-xs md:text-sm font-black uppercase tracking-widest rtl:tracking-normal hover:text-blue-600 transition-colors flex items-center gap-2">
                {t("newsMore")}
              </Link>
            </div>

            <div className="max-w-4xl">
              {events
                .filter(event => new Date(event.end_time || event.start_time).getTime() > new Date().getTime())
                .slice(0, 5)
                .map((event) => (
                <button 
                  key={event.id} 
                  onClick={() => setSelectedEvent(event)}
                  className="w-full group border-b border-black/5 py-4 md:py-6 flex flex-col md:flex-row md:items-center gap-2 md:gap-4 hover:bg-gray-50/50 px-4 -mx-4 rounded-xl transition-all text-start"
                >
                  <div className="md:w-48 shrink-0">
                    <p className="text-xs md:text-sm font-black text-gray-400">
                      {new Date(event.start_time).toLocaleDateString(language === 'ja' ? 'ja-JP' : language === "zh" ? 'zh-CN' : language === "es" ? "es-ES" : language === "fr" ? "fr-FR" : language === "de" ? "de-DE" : language === "it" ? "it-IT" : language === "pt" ? "pt-BR" : language === "nl" ? "nl-NL" : language === "ko" ? "ko-KR" : language === "ar" ? "ar-EG" : language === "hu" ? 'hu-HU' : language === "ro" ? 'ro-RO' : language === "sk" ? 'sk-SK' : language === "bg" ? 'bg-BG' : language === "hr" ? 'hr-HR' : language === "sl" ? 'sl-SI' : language === "lt" ? 'lt-LT' : language === "lv" ? 'lv-LV' : language === "no" ? 'nb-NO' : language === "fi" ? 'fi-FI' : language === "da" ? 'da-DK' : language === "sv" ? 'sv-SE' : language === "pl" ? 'pl-PL' : language === "tr" ? 'tr-TR' : language === "ru" ? 'ru-RU' : 'en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base md:text-lg font-black group-hover:text-blue-600 transition-colors">
                      {event.title}
                    </h3>
                    {event.location && (
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-tight rtl:tracking-normaler mt-1">
                        📍 {event.location}
                      </p>
                    )}
                  </div>
                  <div className="md:w-24 shrink-0 flex md:justify-end">
                    <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest rtl:tracking-normal ${
                      event.source === 'google'
                        ? 'bg-blue-50 text-blue-600'
                        : 'bg-black/5 text-gray-500'
                    }`}>
                      {event.source === 'google' ? (language === "es" ? 'Carrera de F1' : language === "fr" ? "Course de F1" : language === "de" ? "F1-Rennen" : language === "it" ? "Gare di F1" : language === "pt" ? "Corridas de F1" : language === "nl" ? "F1-races" : language === "ko" ? "F1 레이스" : language === "ar" ? "سباق F1" : language === "hu" ? 'F1-futam' : language === "ro" ? 'Cursă F1' : language === "sk" ? 'Preteky F1' : language === "bg" ? 'Състезание от F1' : language === "hr" ? 'Utrka F1' : language === "sl" ? 'Dirka F1' : language === "lt" ? 'F1 lenktynės' : language === "lv" ? 'F1 sacīkstes' : language === "no" ? 'F1-løp' : language === "fi" ? 'F1-kilpailu' : language === "da" ? 'F1-løb' : language === "sv" ? 'F1-lopp' : language === "pl" ? 'Wyścig F1' : language === "tr" ? 'Formula 1 Yarışı' : language === "ru" ? 'Гонка Формулы-1' : 'F1 Race') : (language === "es" ? 'Evento' : language === "fr" ? "Événement" : language === "de" ? "Veranstaltung" : language === "it" ? "Evento" : language === "pt" ? "Evento" : language === "nl" ? "Evenement" : language === "ko" ? "이벤트" : language === "ar" ? "الفعاليات" : language === "hu" ? 'Esemény' : language === "ro" ? 'Eveniment' : language === "sk" ? 'Udalosť' : language === "bg" ? 'Събитие' : language === "hr" ? 'Događaj' : language === "sl" ? 'Dogodek' : language === "lt" ? 'Renginys' : language === "lv" ? 'Pasākums' : language === "no" ? 'Arrangement' : language === "fi" ? 'Tapahtuma' : language === "da" ? 'Begivenhed' : language === "sv" ? 'Evenemang' : language === "pl" ? 'Wydarzenie' : language === "tr" ? 'Etkinlik' : language === "ru" ? 'Событие' : 'Event')}
                    </span>
                  </div>
                </button>
              ))}
              {events.length === 0 && (
                <p className="text-gray-400 font-medium">{language === "es" ? "No hay eventos próximos programados." : language === "fr" ? "Aucun événement à venir n’est programmé." : language === "de" ? "Keine kommenden Veranstaltungen geplant." : language === "it" ? "Nessun evento in programma." : language === "pt" ? "Nenhum evento programado." : language === "nl" ? "Geen aankomende evenementen gepland." : language === "ko" ? "예정된 일정이 없습니다." : language === "ar" ? "لا توجد فعاليات قادمة مجدولة." : language === "hu" ? "Nincsenek közelgő események." : language === "ro" ? "Nu există evenimente viitoare." : language === "sk" ? "Nie sú naplánované žiadne nadchádzajúce udalosti." : language === "bg" ? "Няма планирани предстоящи събития." : language === "hr" ? "Nema planiranih nadolazećih događaja." : language === "sl" ? "Ni načrtovanih prihajajočih dogodkov." : language === "lt" ? "Artėjančių renginių nesuplanuota." : language === "lv" ? "Nav ieplānotu gaidāmo pasākumu." : language === "no" ? "Ingen kommende arrangementer." : language === "fi" ? "Ei tulevia tapahtumia." : language === "da" ? "Ingen kommende begivenheder." : language === "sv" ? "Inga kommande evenemang." : language === "pl" ? "Brak nadchodzących wydarzeń." : language === "tr" ? "Planlanan yaklaşan etkinlik yok." : language === "ru" ? "Предстоящих событий не запланировано." : "No upcoming events scheduled."}</p>
              )}
            </div>
          </div>
        </section>

        {/* Event Detail Modal */}
        {selectedEvent && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setSelectedEvent(null)}
          >
            <div 
              className="bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl md:rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`h-2 shrink-0 ${selectedEvent.source === 'google' ? 'bg-blue-600' : 'bg-black'}`} />
              
              <div className="overflow-y-auto flex-1 custom-scrollbar">
                <div className="p-6 md:p-12">
                  <div className="flex justify-between items-start mb-6 md:mb-8">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest rtl:tracking-normal ${selectedEvent.source === 'google' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                      {selectedEvent.source === 'google' ? (language === "es" ? 'Calendario de carreras' : language === "fr" ? "Calendrier des courses" : language === "de" ? "Rennkalender" : language === "it" ? "Calendario delle gare" : language === "pt" ? "Calendário de corridas" : language === "nl" ? "Racekalender" : language === "ko" ? "레이스 일정" : language === "ar" ? "جدول السباقات" : language === "hu" ? 'Versenynaptár' : language === "ro" ? 'Calendarul curselor' : language === "sk" ? 'Kalendár pretekov' : language === "bg" ? 'Календар на състезанията' : language === "hr" ? 'Kalendar utrka' : language === "sl" ? 'Koledar dirk' : language === "lt" ? 'Lenktynių kalendorius' : language === "lv" ? 'Sacīkšu kalendārs' : language === "no" ? 'Løpskalender' : language === "fi" ? 'Kilpailukalenteri' : language === "da" ? 'Løbskalender' : language === "sv" ? 'Loppschema' : language === "pl" ? 'Harmonogram wyścigu' : language === "tr" ? 'Yarış Takvimi' : language === "ru" ? 'Расписание гонок' : 'Race Schedule') : (language === "es" ? 'Evento' : language === "fr" ? "Événement" : language === "de" ? "Veranstaltung" : language === "it" ? "Evento" : language === "pt" ? "Evento" : language === "nl" ? "Evenement" : language === "ko" ? "이벤트" : language === "ar" ? "الفعاليات" : language === "hu" ? 'Esemény' : language === "ro" ? 'Eveniment' : language === "sk" ? 'Udalosť' : language === "bg" ? 'Събитие' : language === "hr" ? 'Događaj' : language === "sl" ? 'Dogodek' : language === "lt" ? 'Renginys' : language === "lv" ? 'Pasākums' : language === "no" ? 'Arrangement' : language === "fi" ? 'Tapahtuma' : language === "da" ? 'Begivenhed' : language === "sv" ? 'Evenemang' : language === "pl" ? 'Wydarzenie' : language === "tr" ? 'Etkinlik' : language === "ru" ? 'Событие' : 'Event')}
                    </span>
                    <button onClick={() => setSelectedEvent(null)} className="text-gray-400 hover:text-black text-2xl p-2 -me-2 -mt-2 transition-colors">✕</button>
                  </div>
                  
                  <h3 className="text-2xl md:text-4xl font-black tracking-tight rtl:tracking-normaler mb-6 md:mb-8 leading-tight">
                    {selectedEvent.title}
                  </h3>
                  
                  <div className="space-y-6 md:space-y-8">
                    <div className="flex items-start gap-4 md:gap-5">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-lg md:text-xl shrink-0">📅</div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-1">{language === "es" ? "Fecha y hora" : language === "fr" ? "Date et heure" : language === "de" ? "Datum und Uhrzeit" : language === "it" ? "Data e ora" : language === "pt" ? "Data e hora" : language === "nl" ? "Datum en tijd" : language === "ko" ? "날짜와 시간" : language === "ar" ? "التاريخ والوقت" : language === "hu" ? "Dátum és időpont" : language === "ro" ? "Data și ora" : language === "sk" ? "Dátum a čas" : language === "bg" ? "Дата и час" : language === "hr" ? "Datum i vrijeme" : language === "sl" ? "Datum in čas" : language === "lt" ? "Data ir laikas" : language === "lv" ? "Datums un laiks" : language === "no" ? "Dato og klokkeslett" : language === "fi" ? "Päivämäärä ja kellonaika" : language === "da" ? "Dato og tid" : language === "sv" ? "Datum och tid" : language === "pl" ? "Data i godzina" : language === "tr" ? "Tarih ve Saat" : language === "ru" ? "Дата и время" : "Date & Time"}</p>
                        <p className="font-bold text-base md:text-lg">
                          {new Date(selectedEvent.start_time).toLocaleString(language === 'ja' ? 'ja-JP' : language === "zh" ? 'zh-CN' : language === "es" ? "es-ES" : language === "fr" ? "fr-FR" : language === "de" ? "de-DE" : language === "it" ? "it-IT" : language === "pt" ? "pt-BR" : language === "nl" ? "nl-NL" : language === "ko" ? "ko-KR" : language === "ar" ? "ar-EG" : language === "hu" ? 'hu-HU' : language === "ro" ? 'ro-RO' : language === "sk" ? 'sk-SK' : language === "bg" ? 'bg-BG' : language === "hr" ? 'hr-HR' : language === "sl" ? 'sl-SI' : language === "lt" ? 'lt-LT' : language === "lv" ? 'lv-LV' : language === "no" ? 'nb-NO' : language === "fi" ? 'fi-FI' : language === "da" ? 'da-DK' : language === "sv" ? 'sv-SE' : language === "pl" ? 'pl-PL' : language === "tr" ? 'tr-TR' : language === "ru" ? 'ru-RU' : 'en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>

                    {selectedEvent.location && (
                      <div className="flex items-start gap-4 md:gap-5">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-lg md:text-xl shrink-0">📍</div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-1">{language === "es" ? "Lugar" : language === "fr" ? "Lieu" : language === "de" ? "Ort" : language === "it" ? "Luogo" : language === "pt" ? "Local" : language === "nl" ? "Locatie" : language === "ko" ? "장소" : language === "ar" ? "المكان" : language === "hu" ? "Helyszín" : language === "ro" ? "Locație" : language === "sk" ? "Miesto" : language === "bg" ? "Място" : language === "hr" ? "Mjesto" : language === "sl" ? "Kraj" : language === "lt" ? "Vieta" : language === "lv" ? "Vieta" : language === "no" ? "Sted" : language === "fi" ? "Paikka" : language === "da" ? "Sted" : language === "sv" ? "Plats" : language === "pl" ? "Miejsce" : language === "tr" ? "Konum" : language === "ru" ? "Место" : "Location"}</p>
                          <p className="font-bold text-base md:text-lg">{selectedEvent.location}</p>
                        </div>
                      </div>
                    )}

                    {selectedEvent.description && (
                      <div className="pt-6 md:pt-8 border-t border-black/5">
                        <p className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-4">{language === "es" ? "Detalles" : language === "fr" ? "Détails" : language === "de" ? "Details" : language === "it" ? "Dettagli" : language === "pt" ? "Detalhes" : language === "nl" ? "Details" : language === "ko" ? "상세 정보" : language === "ar" ? "التفاصيل" : language === "hu" ? "Részletek" : language === "ro" ? "Detalii" : language === "sk" ? "Podrobnosti" : language === "bg" ? "Подробности" : language === "hr" ? "Detalji" : language === "sl" ? "Podrobnosti" : language === "lt" ? "Detalės" : language === "lv" ? "Detaļas" : language === "no" ? "Detaljer" : language === "fi" ? "Tiedot" : language === "da" ? "Detaljer" : language === "sv" ? "Detaljer" : language === "pl" ? "Szczegóły" : language === "tr" ? "Ayrıntıları Gör" : language === "ru" ? "Подробнее" : "Details"}</p>
                        <div className="text-sm text-gray-600 leading-relaxed font-medium whitespace-pre-wrap break-words">
                          {selectedEvent.description}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-4 md:p-8 border-t border-black/5 bg-gray-50/50">
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="w-full py-3 md:py-4 bg-black text-white font-black uppercase tracking-[0.2em] rtl:tracking-normal text-xs rounded-2xl hover:bg-gray-800 transition-all shadow-xl"
                >
                  {language === "es" ? "Cerrar" : language === "fr" ? "Fermer" : language === "de" ? "Schließen" : language === "it" ? "Chiudi" : language === "pt" ? "Fechar" : language === "nl" ? "Sluiten" : language === "ko" ? "닫기" : language === "ar" ? "إغلاق" : language === "hu" ? "Részletek bezárása" : language === "ro" ? "Închide detaliile" : language === "sk" ? "Zavrieť podrobnosti" : language === "bg" ? "Затвори подробностите" : language === "hr" ? "Zatvori detalje" : language === "sl" ? "Zapri podrobnosti" : language === "lt" ? "Uždaryti detales" : language === "lv" ? "Aizvērt detaļas" : language === "no" ? "Lukk detaljer" : language === "fi" ? "Sulje tiedot" : language === "da" ? "Luk detaljer" : language === "sv" ? "Stäng detaljer" : language === "pl" ? "Zamknij szczegóły" : language === "tr" ? "Ayrıntıları Kapat" : language === "ru" ? "Закрыть подробности" : "Close Details"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Profile Section */}
        <section id="profile" className="pt-6 md:pt-8 pb-12 md:pb-20 border-b border-black/10 bg-gray-50/30">
          <div className="container mx-auto px-4">
            <div className="sticky top-[73px] z-10 bg-white/95 backdrop-blur-sm py-3 md:py-4 mb-4 md:mb-6 border-b border-black">
              <h2 className="text-2xl md:text-4xl font-black tracking-tight rtl:tracking-normaler">{t("profileHeading")}</h2>
            </div>
            <div className="max-w-4xl">
              <p className="text-base md:text-xl font-medium mb-8 md:mb-12 leading-relaxed text-gray-700">{profileText}</p>

              <div className="flex flex-wrap justify-start gap-4 md:gap-6 mb-10 md:mb-16">
                {snsLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-14 h-14 md:w-20 md:h-20 bg-white border border-black/10 rounded-2xl hover:bg-black/5 hover:scale-110 transition-all shadow-sm"
                    title={link.name}
                  >
                    <img {...generateImageProps(link.icon, link.name, "sns", undefined, language)} className={(link as any).size === "lg" ? "w-10 h-10 md:w-14 md:h-14 object-contain" : "w-8 h-8 md:w-12 md:h-12 object-contain"} />
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {linktreeLinks.map((link) => (
                  <a
                    key={link.title}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 md:px-6 py-3 md:py-4 bg-gray-50 border border-black/10 rounded-xl text-center hover:bg-black hover:text-white transition-all text-[10px] md:text-xs font-black uppercase tracking-widest rtl:tracking-normal shadow-sm"
                  >
                    {link.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact/Request */}
        <div className="flex flex-col">
          <section id="request" className="pt-6 md:pt-8 pb-16 md:pb-24 px-4 border-b border-black/10 text-center bg-white">
            <div className="sticky top-[73px] z-10 bg-white/95 backdrop-blur-sm py-3 md:py-4 mb-4 md:mb-6 border-b border-black text-start container mx-auto">
              <h2 className="text-2xl md:text-4xl font-black tracking-tight rtl:tracking-normaler">{t("requestHeading")}</h2>
            </div>
            <p className="mb-8 md:mb-10 text-gray-500 font-medium text-sm md:text-base">{t("requestText")}</p>
            <a
              href="https://forms.gle/7vbRQrDKF4MZpv1G8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 md:px-10 py-3 md:py-4 bg-black text-white font-black uppercase tracking-widest rtl:tracking-normal hover:bg-black/90 transition-all rounded-full text-sm"
            >
              {t("requestBtn")}
            </a>
          </section>

          <section id="contact" className="pt-6 md:pt-8 pb-12 md:pb-20 px-4 text-center bg-gray-50/30">
            <div className="sticky top-[73px] z-10 bg-white/95 backdrop-blur-sm py-3 md:py-4 mb-4 md:mb-6 border-b border-black text-start container mx-auto">
              <h2 className="text-2xl md:text-4xl font-black tracking-tight rtl:tracking-normaler">{t("contactHeading")}</h2>
            </div>
            <p className="mb-8 md:mb-10 text-gray-500 font-medium text-sm md:text-base">{t("contactText")}</p>
            <a
              href="https://forms.gle/sCnwiNJ5gkLLt9Bn8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 md:px-10 py-3 md:py-4 bg-black text-white font-black uppercase tracking-widest rtl:tracking-normal hover:bg-black/90 transition-all rounded-full text-sm"
            >
              {t("contactBtn")}
            </a>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
