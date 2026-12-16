"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

const COOKIE_KEY = "rt18_cookie_consent";

type ConsentState = "accepted" | "rejected" | null;

export function CookieBanner() {
  const { language, localize } = useLanguage();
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
  const [consent, setConsent] = useState<ConsentState>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(COOKIE_KEY) as ConsentState | null;
    setConsent(stored);
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, "accepted");
    setConsent("accepted");
  };

  const reject = () => {
    localStorage.setItem(COOKIE_KEY, "rejected");
    setConsent("rejected");
  };

  if (!mounted || consent !== null) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="max-w-2xl mx-auto bg-white border border-black/10 rounded-2xl shadow-2xl overflow-hidden">
        {!showDetail ? (
          // Main banner
          <div className="p-6">
            <div className="flex items-start gap-3 mb-5">
              <span className="text-2xl">🍪</span>
              <div>
                <h3 className="font-black text-base mb-1">{ja ? "Cookie について" : zh ? "关于 Cookie" : es ? "Sobre las cookies" : fr ? "À propos des cookies" : de ? "Über Cookies" : it ? "Informazioni sui cookie" : pt ? "Informações sobre cookies" : nl ? "Over cookies" : ko ? "쿠키 안내" : ar ? "حول ملفات تعريف الارتباط" : hu ? "A sütikről" : ro ? "Despre cookie-uri" : sk ? "O súboroch cookie" : bg ? "За бисквитките" : hr ? "O kolačićima" : sl ? "O piškotkih" : lt ? "Apie slapukus" : lv ? "Par sīkdatnēm" : no ? "Om cookies" : fi ? "Tietoa evästeistä" : da ? "Om cookies" : sv ? "Om cookies" : pl ? "O plikach cookie" : tr ? "Çerezler Hakkında" : ru ? "О файлах cookie" : "About Cookies"}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {ja
                    ? "このサイトはGoogle Analytics などの Cookie を使用してアクセス解析・利便性向上を行っています。同意することで最適なエクスペリエンスを提供できます。" : zh ? "本站使用 Google Analytics 等 Cookie 进行访问分析并提升便利性。同意后可获得更佳体验。"
                    : es ? "Este sitio utiliza cookies, incluido Google Analytics, para analizar el tráfico y mejorar tu experiencia. Al aceptarlas, nos ayudas a ofrecerte la mejor experiencia posible." : fr ? "Ce site utilise des cookies, y compris Google Analytics, pour analyser le trafic et améliorer votre expérience. En les acceptant, vous nous aidez à vous offrir la meilleure expérience possible." : de ? "Diese Website verwendet Cookies, einschließlich Google Analytics, um den Datenverkehr zu analysieren und Ihr Erlebnis zu verbessern. Mit Ihrer Zustimmung helfen Sie uns, Ihnen das bestmögliche Erlebnis zu bieten." : it ? "Questo sito utilizza cookie, incluso Google Analytics, per analizzare il traffico e migliorare la tua esperienza. Accettandoli, ci aiuti a offrirti la migliore esperienza possibile." : pt ? "Este site utiliza cookies, incluindo o Google Analytics, para analisar o tráfego e melhorar sua experiência. Ao aceitá-los, você nos ajuda a oferecer a melhor experiência possível." : nl ? "Deze site gebruikt cookies, waaronder Google Analytics, om verkeer te analyseren en je ervaring te verbeteren. Door ze te accepteren help je ons de best mogelijke ervaring te bieden." : ko ? "이 사이트는 트래픽 분석과 이용 경험 개선을 위해 Google Analytics를 포함한 쿠키를 사용합니다. 동의해 주시면 더 나은 경험을 제공하는 데 도움이 됩니다." : ar ? "يستخدم هذا الموقع ملفات تعريف الارتباط، بما في ذلك Google Analytics، لتحليل حركة الزيارات وتحسين تجربتك. بموافقتك، تساعدنا على تقديم أفضل تجربة ممكنة." : hu ? "Ez a weboldal sütiket használ, köztük a Google Analyticset is, a forgalom elemzésére és az élmény javítására. Elfogadásukkal segítesz nekünk a lehető legjobb élményt nyújtani." : ro ? "Acest site folosește cookie-uri, inclusiv Google Analytics, pentru analiza traficului și îmbunătățirea experienței tale. Acceptându-le, ne ajuți să oferim cea mai bună experiență posibilă." : sk ? "Táto stránka používa súbory cookie vrátane Google Analytics na analýzu návštevnosti a zlepšenie tvojho zážitku. Ich prijatím nám pomáhaš poskytovať čo najlepší zážitok." : bg ? "Този сайт използва бисквитки, включително Google Analytics, за анализ на трафика и подобряване на изживяването ти. Приемайки ги, ни помагаш да предлагаме възможно най-доброто изживяване." : hr ? "Ova stranica koristi kolačiće, uključujući Google Analytics, za analizu prometa i poboljšanje tvog iskustva. Prihvaćanjem nam pomažeš pružiti najbolje moguće iskustvo." : sl ? "Ta stran uporablja piškotke, vključno z Google Analytics, za analizo prometa in izboljšanje tvoje izkušnje. S sprejetjem nam pomagaš zagotoviti najboljšo možno izkušnjo." : lt ? "Ši svetainė naudoja slapukus, įskaitant Google Analytics, srautui analizuoti ir tavo patirčiai gerinti. Sutikdamas (-a) padedi mums užtikrinti geriausią įmanomą patirtį." : lv ? "Šī vietne izmanto sīkdatnes, tostarp Google Analytics, lai analizētu datplūsmu un uzlabotu tavu pieredzi. Piekrītot tu palīdzi mums nodrošināt vislabāko iespējamo pieredzi." : no ? "Dette nettstedet bruker cookies, inkludert Google Analytics, for å analysere trafikk og forbedre opplevelsen din. Ved å godta dem hjelper du oss å tilby den best mulige opplevelsen." : fi ? "Tämä sivusto käyttää evästeitä, mukaan lukien Google Analyticsia, liikenteen analysointiin ja käyttökokemuksesi parantamiseen. Hyväksymällä ne autat meitä tarjoamaan parhaan mahdollisen kokemuksen." : da ? "Denne hjemmeside bruger cookies, herunder Google Analytics, til at analysere trafikken og forbedre din oplevelse. Ved at acceptere dem hjælper du os med at give den bedst mulige oplevelse." : sv ? "Denna webbplats använder cookies, inklusive Google Analytics, för att analysera trafiken och förbättra din upplevelse. Genom att acceptera dem hjälper du oss att ge bästa möjliga upplevelse." : pl ? "Ta strona używa plików cookie, w tym Google Analytics, aby analizować ruch i ulepszać Twoje wrażenia. Akceptując je, pomagasz nam zapewnić jak najlepsze doświadczenie." : tr ? "Bu site, trafiği analiz etmek ve deneyiminizi iyileştirmek için Google Analytics dahil çerezler kullanır. Kabul ederek mümkün olan en iyi deneyimi sunmamıza yardımcı olursunuz." : ru ? "Этот сайт использует файлы cookie, включая Google Analytics, для анализа трафика и улучшения работы сайта. Принимая их, вы помогаете нам сделать сайт лучше." : "This site uses cookies, including Google Analytics, to analyse traffic and improve your experience. By accepting, you help us provide the best possible experience."}
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={accept}
                className="flex-1 py-3 bg-black text-white rounded-xl text-sm font-black hover:bg-gray-900 transition-colors active:scale-[0.98]"
              >
                {ja ? "すべて同意" : zh ? "全部同意" : es ? "Aceptar todo" : fr ? "Tout accepter" : de ? "Alle akzeptieren" : it ? "Accetta tutto" : pt ? "Aceitar tudo" : nl ? "Alles accepteren" : ko ? "모두 동의" : ar ? "قبول الكل" : hu ? "Összes elfogadása" : ro ? "Acceptă toate" : sk ? "Prijať všetky" : bg ? "Приеми всички" : hr ? "Prihvati sve" : sl ? "Sprejmi vse" : lt ? "Priimti viską" : lv ? "Pieņemt visu" : no ? "Godta alle" : fi ? "Hyväksy kaikki" : da ? "Accepter alle" : sv ? "Acceptera alla" : pl ? "Akceptuj wszystkie" : tr ? "Tümünü Kabul Et" : ru ? "Принять все" : "Accept All"}
              </button>
              <button
                onClick={reject}
                className="flex-1 py-3 border border-black/20 rounded-xl text-sm font-black hover:bg-gray-50 transition-colors active:scale-[0.98]"
              >
                {ja ? "同意しない" : zh ? "不同意" : es ? "Rechazar" : fr ? "Refuser" : de ? "Ablehnen" : it ? "Rifiuta" : pt ? "Recusar" : nl ? "Weigeren" : ko ? "동의하지 않음" : ar ? "رفض" : hu ? "Elutasítás" : ro ? "Refuză" : sk ? "Odmietnuť" : bg ? "Откажи" : hr ? "Odbij" : sl ? "Zavrni" : lt ? "Atmesti" : lv ? "Noraidīt" : no ? "Avvis" : fi ? "Hylkää" : da ? "Afvis" : sv ? "Avvisa" : pl ? "Odrzuć" : tr ? "Reddet" : ru ? "Отклонить" : "Decline"}
              </button>
              <button
                onClick={() => setShowDetail(true)}
                className="sm:w-auto px-4 py-3 text-sm font-bold text-gray-400 hover:text-black transition-colors"
              >
                {ja ? "詳細 →" : zh ? "详情 →" : es ? "Detalles →" : fr ? "Détails →" : de ? "Details →" : it ? "Dettagli →" : pt ? "Detalhes →" : nl ? "Details →" : ko ? "자세히 보기 →" : ar ? "التفاصيل ←" : hu ? "Részletek →" : ro ? "Detalii →" : sk ? "Podrobnosti →" : bg ? "Подробности →" : hr ? "Detalji →" : sl ? "Podrobnosti →" : lt ? "Detalės →" : lv ? "Detaļas →" : no ? "Detaljer →" : fi ? "Tiedot →" : da ? "Detaljer →" : sv ? "Detaljer →" : pl ? "Szczegóły →" : tr ? "Ayrıntılar →" : ru ? "Подробнее →" : "Details →"}
              </button>
            </div>
          </div>
        ) : (
          // Detail view
          <div className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-black text-base">{ja ? "Cookie の詳細設定" : zh ? "Cookie 详细设置" : es ? "Configuración de cookies" : fr ? "Paramètres des cookies" : de ? "Cookie-Einstellungen" : it ? "Impostazioni dei cookie" : pt ? "Configurações de cookies" : nl ? "Cookie-instellingen" : ko ? "쿠키 설정" : ar ? "إعدادات ملفات تعريف الارتباط" : hu ? "Sütibeállítások" : ro ? "Setări cookie-uri" : sk ? "Nastavenia súborov cookie" : bg ? "Настройки за бисквитки" : hr ? "Postavke kolačića" : sl ? "Nastavitve piškotkov" : lt ? "Slapukų nustatymai" : lv ? "Sīkdatņu iestatījumi" : no ? "Cookie-innstillinger" : fi ? "Evästeasetukset" : da ? "Cookieindstillinger" : sv ? "Cookieinställningar" : pl ? "Ustawienia plików cookie" : tr ? "Çerez Ayarları" : ru ? "Настройки cookie" : "Cookie Settings"}</h3>
              <button
                onClick={() => setShowDetail(false)}
                className="text-gray-400 hover:text-black transition-colors text-sm font-bold"
              >
                {ja ? "← 戻る" : zh ? "← 返回" : es ? "← Volver" : fr ? "← Retour" : de ? "← Zurück" : it ? "← Indietro" : pt ? "← Voltar" : nl ? "← Terug" : ko ? "← 뒤로" : ar ? "رجوع →" : hu ? "← Vissza" : ro ? "← Înapoi" : sk ? "← Späť" : bg ? "← Назад" : hr ? "← Natrag" : sl ? "← Nazaj" : lt ? "← Atgal" : lv ? "← Atpakaļ" : no ? "← Tilbake" : fi ? "← Takaisin" : da ? "← Tilbage" : sv ? "← Tillbaka" : pl ? "← Wstecz" : tr ? "← Geri" : ru ? "← Назад" : "← Back"}
              </button>
            </div>
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-black">{ja ? "必須 Cookie" : zh ? "必需 Cookie" : es ? "Cookies esenciales" : fr ? "Cookies essentiels" : de ? "Notwendige Cookies" : it ? "Cookie essenziali" : pt ? "Cookies essenciais" : nl ? "Essentiële cookies" : ko ? "필수 쿠키" : ar ? "ملفات تعريف الارتباط الأساسية" : hu ? "Szükséges sütik" : ro ? "Cookie-uri necesare" : sk ? "Nevyhnutné súbory cookie" : bg ? "Необходими бисквитки" : hr ? "Nužni kolačići" : sl ? "Nujni piškotki" : lt ? "Būtinieji slapukai" : lv ? "Nepieciešamās sīkdatnes" : no ? "Nødvendige cookies" : fi ? "Välttämättömät evästeet" : da ? "Nødvendige cookies" : sv ? "Nödvändiga cookies" : pl ? "Niezbędne pliki cookie" : tr ? "Zorunlu Çerezler" : ru ? "Необходимые cookie" : "Essential Cookies"}</span>
                  <span className="text-[10px] font-black text-white bg-black rounded-full px-2 py-0.5">{ja ? "常に有効" : zh ? "始终启用" : es ? "Siempre activas" : fr ? "Toujours actifs" : de ? "Immer aktiv" : it ? "Sempre attivi" : pt ? "Sempre ativos" : nl ? "Altijd actief" : ko ? "항상 활성화" : ar ? "مفعّلة دائمًا" : hu ? "Mindig aktív" : ro ? "Mereu activ" : sk ? "Vždy aktívne" : bg ? "Винаги активни" : hr ? "Uvijek aktivni" : sl ? "Vedno aktivni" : lt ? "Visada aktyvūs" : lv ? "Vienmēr aktīvas" : no ? "Alltid aktiv" : fi ? "Aina käytössä" : da ? "Altid aktive" : sv ? "Alltid aktiva" : pl ? "Zawsze aktywne" : tr ? "Her zaman açık" : ru ? "Всегда включено" : "Always on"}</span>
                </div>
                <p className="text-xs text-gray-500">{ja ? "サイトの基本機能（ログイン状態の保持など）に必要です。" : zh ? "网站基本功能（如保持登录状态）所必需。" : es ? "Necesarias para funciones básicas del sitio, como mantener tu sesión iniciada." : fr ? "Nécessaires aux fonctions de base du site, comme le maintien de votre session." : de ? "Für grundlegende Funktionen der Website erforderlich, z. B. um Sie angemeldet zu halten." : it ? "Necessari per le funzioni di base del sito, ad esempio per mantenere l’accesso." : pt ? "Necessários para as funções básicas do site, como manter você conectado." : nl ? "Nodig voor basisfuncties van de site, zoals ingelogd blijven." : ko ? "로그인 상태 유지 등 사이트의 기본 기능에 필요합니다." : ar ? "ضرورية للوظائف الأساسية للموقع، مثل الحفاظ على تسجيل دخولك." : hu ? "A weboldal alapvető működéséhez szükséges, például a bejelentkezés fenntartásához." : ro ? "Necesare pentru funcționarea de bază a site-ului, de exemplu pentru a te menține conectat." : sk ? "Potrebné na základné fungovanie stránky, napríklad na to, aby si zostal prihlásený." : bg ? "Необходими за основното функциониране на сайта, например за да останеш вписан." : hr ? "Potrebni za osnovno funkcioniranje stranice, na primjer da ostaneš prijavljen/prijavljena." : sl ? "Potrebni za osnovno delovanje strani, na primer da ostaneš prijavljen/prijavljena." : lt ? "Reikalingi pagrindiniam svetainės veikimui, pavyzdžiui, kad liktum prisijungęs (-usi)." : lv ? "Nepieciešamas vietnes pamatdarbībai, piemēram, lai tu paliktu pieteicies (-usies)." : no ? "Nødvendig for nettstedets grunnfunksjoner, for eksempel å holde deg innlogget." : fi ? "Tarvitaan sivuston perustoimintoihin, esimerkiksi sisäänkirjautumisen säilyttämiseen." : da ? "Påkrævet for hjemmesidens grundlæggende funktioner, f.eks. for at holde dig logget ind." : sv ? "Krävs för webbplatsens grundläggande funktioner, till exempel för att hålla dig inloggad." : pl ? "Wymagane do podstawowych funkcji strony, takich jak utrzymanie zalogowania." : tr ? "Oturumunuzu açık tutmak gibi temel site işlevleri için gereklidir." : ru ? "Необходимы для основных функций сайта, например для сохранения входа в аккаунт." : "Required for basic site functions, such as keeping you signed in."}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-black">{ja ? "分析 Cookie" : zh ? "分析 Cookie" : es ? "Cookies de análisis" : fr ? "Cookies d’analyse" : de ? "Analyse-Cookies" : it ? "Cookie di analisi" : pt ? "Cookies de análise" : nl ? "Analytische cookies" : ko ? "분석 쿠키" : ar ? "ملفات تعريف ارتباط التحليل" : hu ? "Elemzési sütik" : ro ? "Cookie-uri de analiză" : sk ? "Analytické súbory cookie" : bg ? "Аналитични бисквитки" : hr ? "Analitički kolačići" : sl ? "Analitični piškotki" : lt ? "Analitiniai slapukai" : lv ? "Analītiskās sīkdatnes" : no ? "Analysecookies" : fi ? "Analytiikkaevästeet" : da ? "Analysecookies" : sv ? "Analyscookies" : pl ? "Analityczne pliki cookie" : tr ? "Analiz Çerezleri" : ru ? "Аналитические cookie" : "Analytics Cookies"}</span>
                  <span className="text-[10px] font-bold text-gray-500">Google Analytics</span>
                </div>
                <p className="text-xs text-gray-500">{ja ? "アクセス状況の把握・サービス改善のために使用します。個人を特定する情報は収集しません。" : zh ? "用于了解访问情况与改进服务，不会收集可识别个人身份的信息。" : es ? "Se utilizan para comprender el tráfico y mejorar el servicio. No se recopila información de identificación personal." : fr ? "Utilisés pour comprendre le trafic et améliorer le service. Aucune information d’identification personnelle n’est collectée." : de ? "Werden verwendet, um den Datenverkehr zu verstehen und den Service zu verbessern. Es werden keine personenbezogenen Daten erfasst." : it ? "Utilizzati per comprendere il traffico e migliorare il servizio. Non vengono raccolti dati personali." : pt ? "Utilizados para entender o tráfego e melhorar o serviço. Nenhum dado pessoal é coletado." : nl ? "Gebruikt om verkeer te begrijpen en de service te verbeteren. Er worden geen persoonsgegevens verzameld." : ko ? "트래픽 파악과 서비스 개선에 사용됩니다. 개인을 식별할 수 있는 정보는 수집하지 않습니다." : ar ? "تُستخدم لفهم حركة الزيارات وتحسين الخدمة. لا يتم جمع أي معلومات تحدد الهوية الشخصية." : hu ? "A forgalom elemzésére és a szolgáltatás fejlesztésére használjuk. Személyazonosításra alkalmas információt nem gyűjtünk." : ro ? "Folosim pentru analiza traficului și îmbunătățirea serviciului. Nu colectăm informații care te pot identifica personal." : sk ? "Používame ich na analýzu návštevnosti a zlepšovanie služby. Nezhromažďujeme informácie, ktoré by ťa mohli osobne identifikovať." : bg ? "Използваме ги за анализ на трафика и подобряване на услугата. Не събираме информация, която може да те идентифицира лично." : hr ? "Koristimo ih za analizu prometa i poboljšanje usluge. Ne prikupljamo informacije koje te mogu osobno identificirati." : sl ? "Uporabljamo jih za analizo prometa in izboljšanje storitve. Ne zbiramo informacij, ki bi te lahko osebno identificirale." : lt ? "Naudojame juos srautui analizuoti ir paslaugai gerinti. Nerenkame informacijos, kuri galėtų tave asmeniškai identifikuoti." : lv ? "Mēs tās izmantojam datplūsmas analīzei un pakalpojuma uzlabošanai. Mēs nevācam informāciju, kas varētu tevi personīgi identificēt." : no ? "Brukes til å analysere trafikk og forbedre tjenesten. Vi samler ikke inn personidentifiserbar informasjon." : fi ? "Käytetään liikenteen analysointiin ja palvelun parantamiseen. Emme kerää henkilökohtaisesti tunnistettavia tietoja." : da ? "Bruges til at analysere trafikken og forbedre tjenesten. Vi indsamler ikke personligt identificerbare oplysninger." : sv ? "Används för att analysera trafiken och förbättra tjänsten. Vi samlar inte in personligt identifierbar information." : pl ? "Służą do analizy ruchu i ulepszania usługi. Nie zbieramy informacji umożliwiających identyfikację osoby." : tr ? "Trafiği anlamak ve hizmeti iyileştirmek için kullanılır. Kişisel olarak tanımlanabilir bilgi toplanmaz." : ru ? "Используются для анализа трафика и улучшения сервиса. Личная информация, позволяющая идентифицировать пользователя, не собирается." : "Used to understand traffic and improve the service. No personally identifying information is collected."}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={accept}
                className="flex-1 py-3 bg-black text-white rounded-xl text-sm font-black hover:bg-gray-900 transition-colors"
              >
                {ja ? "すべて同意" : zh ? "全部同意" : es ? "Aceptar todo" : fr ? "Tout accepter" : de ? "Alle akzeptieren" : it ? "Accetta tutto" : pt ? "Aceitar tudo" : nl ? "Alles accepteren" : ko ? "모두 동의" : ar ? "قبول الكل" : hu ? "Összes elfogadása" : ro ? "Acceptă toate" : sk ? "Prijať všetky" : bg ? "Приеми всички" : hr ? "Prihvati sve" : sl ? "Sprejmi vse" : lt ? "Priimti viską" : lv ? "Pieņemt visu" : no ? "Godta alle" : fi ? "Hyväksy kaikki" : da ? "Accepter alle" : sv ? "Acceptera alla" : pl ? "Akceptuj wszystkie" : tr ? "Tümünü Kabul Et" : ru ? "Принять все" : "Accept All"}
              </button>
              <button
                onClick={reject}
                className="flex-1 py-3 border border-black/20 rounded-xl text-sm font-black hover:bg-gray-50 transition-colors"
              >
                {ja ? "同意しない" : zh ? "不同意" : es ? "Rechazar" : fr ? "Refuser" : de ? "Ablehnen" : it ? "Rifiuta" : pt ? "Recusar" : nl ? "Weigeren" : ko ? "동의하지 않음" : ar ? "رفض" : hu ? "Elutasítás" : ro ? "Refuză" : sk ? "Odmietnuť" : bg ? "Откажи" : hr ? "Odbij" : sl ? "Zavrni" : lt ? "Atmesti" : lv ? "Noraidīt" : no ? "Avvis" : fi ? "Hylkää" : da ? "Afvis" : sv ? "Avvisa" : pl ? "Odrzuć" : tr ? "Reddet" : ru ? "Отклонить" : "Decline"}
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-4 text-center">
              {ja ? "設定はいつでも変更できます。詳しくは" : zh ? "您可以随时更改这些设置。详情请见" : es ? "Puedes cambiar esta configuración en cualquier momento. Consulta nuestra" : fr ? "Vous pouvez modifier ces paramètres à tout moment. Consultez notre" : de ? "Sie können diese Einstellungen jederzeit ändern. Siehe unsere" : it ? "Puoi modificare queste impostazioni in qualsiasi momento. Consulta la nostra" : pt ? "Você pode alterar estas configurações a qualquer momento. Consulte nossa" : nl ? "Je kunt deze instellingen op elk moment wijzigen. Zie ons" : ko ? "이 설정은 언제든지 변경할 수 있습니다. 자세한 내용은" : ar ? "يمكنك تغيير هذه الإعدادات في أي وقت. راجع" : hu ? "Ezeket a beállításokat bármikor módosíthatod. Részletek:" : ro ? "Poți modifica aceste setări oricând. Detalii:" : sk ? "Tieto nastavenia môžeš kedykoľvek zmeniť. Podrobnosti:" : bg ? "Можеш да промениш тези настройки по всяко време. Подробности:" : hr ? "Te postavke možeš promijeniti u bilo kojem trenutku. Detalji:" : sl ? "Te nastavitve lahko spremeniš kadar koli. Podrobnosti:" : lt ? "Šiuos nustatymus gali keisti bet kada. Detalės:" : lv ? "Šos iestatījumus vari mainīt jebkurā laikā. Detaļas:" : no ? "Du kan endre disse innstillingene når som helst. Detaljer:" : fi ? "Voit muuttaa näitä asetuksia milloin tahansa. Tiedot:" : da ? "Du kan ændre disse indstillinger til enhver tid. Detaljer:" : sv ? "Du kan ändra dessa inställningar när som helst. Detaljer:" : pl ? "Możesz zmienić te ustawienia w dowolnym momencie. Szczegóły:" : tr ? "Bu ayarları istediğiniz zaman değiştirebilirsiniz. Bkz." : ru ? "Вы можете изменить эти настройки в любое время. См. нашу" : "You can change these settings at any time. See our"}
              <Link href={localize("/cookie-privacy-policy")} className="underline hover:text-black">{ja ? "プライバシーポリシー" : zh ? "隐私政策" : es ? "Política de privacidad" : fr ? "Politique de confidentialité" : de ? "Datenschutzerklärung" : it ? "Informativa sulla privacy" : pt ? "Política de privacidade" : nl ? "Privacybeleid" : ko ? "개인정보처리방침" : ar ? "سياسة الخصوصية" : hu ? "Adatvédelmi nyilatkozat" : ro ? "Politica de confidențialitate" : sk ? "Zásady ochrany osobných údajov" : bg ? "Политика за поверителност" : hr ? "Pravila o privatnosti" : sl ? "Pravila o zasebnosti" : lt ? "Privatumo politika" : lv ? "Privātuma politika" : no ? "Personvernerklæring" : fi ? "Tietosuojakäytäntö" : da ? "Privatlivspolitik" : sv ? "Integritetspolicy" : pl ? "Polityka prywatności" : tr ? "Gizlilik Politikası" : ru ? "Политика конфиденциальности" : "Privacy Policy"}</Link>
              {ja ? "をご確認ください。" : zh ? "。" : es ? "." : fr ? "." : de ? "." : it ? "." : pt ? "." : nl ? "." : ko ? "." : ar ? "." : hu ? "." : ro ? "." : sk ? "." : bg ? "." : hr ? "." : sl ? "." : lt ? "." : lv ? "." : no ? "." : fi ? "." : da ? "." : sv ? "." : pl ? "." : tr ? "." : ru ? "." : "."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
