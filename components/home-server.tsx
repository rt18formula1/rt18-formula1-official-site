import HomeClient from "@/components/home-client";
import { getNewsList, getPortfolioList, getEvents } from "@/lib/supabase-queries";
import { fetchGoogleEvents } from "@/lib/calendar-service";
import type { Language } from "@/lib/i18n";

export async function HomeWithLanguage({ language }: { language: Language }) {
  const [news, portfolio, manualEvents, googleEvents] = await Promise.all([
    getNewsList(),
    getPortfolioList(),
    getEvents(),
    fetchGoogleEvents(),
  ]);

  const allEvents = [...manualEvents, ...googleEvents].sort((a, b) => 
    new Date(a.start_time).getTime() - new Date(b.start_time).getTime()
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "rt18_formula1",
    description:
      language === "en"
        ? "rt18_formula1 shares Formula 1 fan art and illustrations, the latest F1 news, and the race calendar."
        : language === "zh"
          ? "rt18_formula1 分享 Formula 1 同人插画、最新 F1 新闻与赛事日历。"
          : language === "es" ? "rt18_formula1 comparte fan art e ilustraciones de Fórmula 1, las últimas noticias de F1 y el calendario de carreras." : language === "fr" ? "rt18_formula1 partage du fan art et des illustrations de Formule 1, les dernières actualités F1 et le calendrier des courses." : language === "de" ? "rt18_formula1 teilt Formel-1-Fanart und Illustrationen, die neuesten F1-News und den Rennkalender." : language === "it" ? "rt18_formula1 condivide fan art e illustrazioni di Formula 1, le ultime notizie di F1 e il calendario delle gare." : language === "pt" ? "rt18_formula1 compartilha fan art e ilustrações de Fórmula 1, as últimas notícias de F1 e o calendário de corridas." : language === "nl" ? "rt18_formula1 deelt Formule 1-fanart en illustraties, het laatste F1-nieuws en de racekalender." : language === "ko" ? "rt18_formula1은 포뮬러 1 팬아트와 일러스트, 최신 F1 뉴스와 레이스 캘린더를 전하는 사이트입니다." : language === "ar" ? "rt18_formula1 هو موقع يقدم رسومات معجبي الفورمولا 1 والرسومات وأحدث أخبار F1 وتقويم السباقات." : language === "hu" ? "Az rt18_formula1 egy weboldal, amely F1-fanartot és illusztrációkat, a legfrissebb F1-híreket és a versenynaptárat teszi közzé." : language === "ro" ? "rt18_formula1 este un site care publică fan art și ilustrații F1, cele mai noi știri F1 și calendarul curselor." : language === "sk" ? "rt18_formula1 je stránka, ktorá zverejňuje fan art a ilustrácie F1, najnovšie správy z F1 a kalendár pretekov." : language === "bg" ? "rt18_formula1 е сайт, който публикува фен арт и илюстрации за F1, най-нови новини за F1 и календар на състезанията." : language === "hr" ? "rt18_formula1 je stranica koja objavljuje fan art i ilustracije F1, najnovije vijesti o F1 i kalendar utrka." : language === "sl" ? "rt18_formula1 je stran, ki objavlja fan art in ilustracije F1, najnovejše novice o F1 in koledar dirk." : language === "lt" ? "rt18_formula1 yra svetainė, skelbianti F1 fanų kūrybą ir iliustracijas, naujausias F1 naujienas ir lenktynių kalendorių." : language === "lv" ? "rt18_formula1 ir vietne, kas publicē F1 fanu mākslu un ilustrācijas, jaunākos F1 jaunumus un sacīkšu kalendāru." : language === "no" ? "rt18_formula1 er en nettside som publiserer F1-fanart og illustrasjoner, de nyeste F1-nyhetene og løpskalenderen." : language === "fi" ? "rt18_formula1 on verkkosivusto, joka julkaisee F1-fanitaidetta ja kuvituksia, uusimmat F1-uutiset sekä kilpailukalenterin." : language === "da" ? "rt18_formula1 er en hjemmeside, der udgiver F1-fanart og illustrationer, de seneste F1-nyheder og løbskalenderen." : language === "sv" ? "rt18_formula1 är en webbplats som publicerar F1-fanart och illustrationer, de senaste F1-nyheterna och loppskalendern." : language === "pl" ? "rt18_formula1 to strona, na której publikowane są fan arty i ilustracje F1, najnowsze wiadomości o F1 oraz kalendarz wyścigów." : language === "tr" ? "rt18_formula1, Formula 1 hayran çizimlerini ve illüstrasyonlarını, en son F1 haberlerini ve yarış takvimini paylaşan bir sitedir." : language === "ru" ? "rt18_formula1 — сайт, публикующий фан-арт и иллюстрации Формулы-1, последние новости F1 и календарь гонок." : "rt18_formula1は、F1のファンアート・イラストと、最新のF1ニュースやレースカレンダーを発信するサイトです。",
    url:
      (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rt18-formula1.meteora-cs.com") +
      (language === "ja" ? "" : `/${language}`),
    inLanguage: language === "zh" ? "zh-CN" : language,
    author: {
      "@type": "Person",
      name: "rt18_formula1",
      email: "contact@meteora-cs.com",
    },
    publisher: {
      "@type": "Person",
      name: "塚本隆正",
      alternateName: "Ryusei Tsukamoto",
      url: "https://ryusei-tsukamoto.meteora-cs.com/",
      email: "contact@meteora-cs.com",
    },
  };

  return (
    <>
      <HomeClient news={news} portfolio={portfolio} events={allEvents} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
