"use client";

import { useState, useEffect } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import { f1OfficialApi, type F1OfficialRace, type RaceResult } from "@/lib/f1-official-api";

export default function F1OfficialClient() {
  const { language, t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [raceSchedule, setRaceSchedule] = useState<F1OfficialRace[]>([]);
  const [selectedRace, setSelectedRace] = useState<F1OfficialRace | null>(null);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'schedule' | 'race' | 'results'>('schedule');

  // 利用可能な年を取得
  useEffect(() => {
    const fetchAvailableYears = async () => {
      try {
        const years = await f1OfficialApi.getAvailableYears();
        setAvailableYears(years);
      } catch (err) {
        console.error('Error setting available years:', err);
      }
    };

    fetchAvailableYears();
  }, []);

  // レーススケジュールを取得
  useEffect(() => {
    const fetchRaceSchedule = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching F1 Official race schedule for year:', selectedYear);
        const schedule = await f1OfficialApi.getRaceSchedule(selectedYear);
        console.log('F1 Official race schedule received:', schedule.length);
        setRaceSchedule(schedule);
      } catch (err) {
        console.error('Error fetching F1 Official race schedule:', err);
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setError(`${language === 'ja' ? 'データの取得に失敗しました: ' : language === "zh" ? '获取数据失败：' : language === "es" ? "Error al obtener los datos: " : language === "fr" ? "Erreur lors de la récupération des données : " : language === "de" ? "Fehler beim Laden der Daten: " : language === "it" ? "Errore durante il caricamento dei dati: " : language === "pt" ? "Erro ao carregar os dados: " : language === "nl" ? "Fout bij het laden van gegevens: " : language === "ko" ? "데이터를 불러오지 못했습니다: " : language === "ar" ? "فشل تحميل البيانات: " : language === "hu" ? 'Nem sikerült lekérni az adatokat: ' : language === "ro" ? 'Nu s-au putut obține datele: ' : language === "sk" ? 'Nepodarilo sa získať údaje: ' : language === "bg" ? 'Неуспешно получаване на данни: ' : language === "hr" ? 'Dohvaćanje podataka nije uspjelo: ' : language === "sl" ? 'Pridobivanje podatkov ni uspelo: ' : language === "lt" ? 'Duomenų gauti nepavyko: ' : language === "lv" ? 'Neizdevās iegūt datus: ' : language === "no" ? 'Kunne ikke hente data: ' : language === "fi" ? 'Tietojen haku epäonnistui: ' : language === "da" ? 'Kunne ikke hente data: ' : language === "sv" ? 'Det gick inte att hämta data: ' : language === "pl" ? 'Nie udało się pobrać danych: ' : language === "tr" ? 'Veriler yüklenemedi: ' : language === "ru" ? 'Не удалось загрузить данные: ' : 'Failed to fetch data: '}${errorMessage}`);
      } finally {
        setLoading(false);
      }
    };

    fetchRaceSchedule();
  }, [selectedYear, language]);

  const handleRaceSelect = (race: F1OfficialRace) => {
    setSelectedRace(race);
    setActiveTab('race');
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString(language === 'ja' ? 'ja-JP' : language === "zh" ? 'zh-CN' : language === "es" ? "es-ES" : language === "fr" ? "fr-FR" : language === "de" ? "de-DE" : language === "it" ? "it-IT" : language === "pt" ? "pt-BR" : language === "nl" ? "nl-NL" : language === "ko" ? "ko-KR" : language === "ar" ? "ar-EG" : language === "hu" ? 'hu-HU' : language === "ro" ? 'ro-RO' : language === "sk" ? 'sk-SK' : language === "bg" ? 'bg-BG' : language === "hr" ? 'hr-HR' : language === "sl" ? 'sl-SI' : language === "lt" ? 'lt-LT' : language === "lv" ? 'lv-LV' : language === "no" ? 'nb-NO' : language === "fi" ? 'fi-FI' : language === "da" ? 'da-DK' : language === "sv" ? 'sv-SE' : language === "pl" ? 'pl-PL' : language === "tr" ? 'tr-TR' : language === "ru" ? 'ru-RU' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const getRaceStatus = (race: F1OfficialRace) => {
    if (race.results && race.results.length > 0) {
      return {
        status: language === 'ja' ? '完了' : language === "zh" ? '已完成' : language === "es" ? "Completado" : language === "fr" ? "Terminée" : language === "de" ? "Abgeschlossen" : language === "it" ? "Completato" : language === "pt" ? "Concluído" : language === "nl" ? "Voltooid" : language === "ko" ? "완료" : language === "ar" ? "مكتمل" : language === "hu" ? 'Befejeződött' : language === "ro" ? 'Finalizat' : language === "sk" ? 'Dokončené' : language === "bg" ? 'Завършено' : language === "hr" ? 'Dovršeno' : language === "sl" ? 'Dokončano' : language === "lt" ? 'Baigta' : language === "lv" ? 'Pabeigts' : language === "no" ? 'Avsluttet' : language === "fi" ? 'Päättynyt' : language === "da" ? 'Afsluttet' : language === "sv" ? 'Avslutad' : language === "pl" ? 'Ukończono' : language === "tr" ? 'Tamamlandı' : language === "ru" ? 'Завершено' : 'Completed',
        color: 'text-green-600',
        icon: '✓'
      };
    } else {
      return {
        status: language === 'ja' ? '予定' : language === "zh" ? '已排定' : language === "es" ? "Programado" : language === "fr" ? "Programmé" : language === "de" ? "Geplant" : language === "it" ? "Programmata" : language === "pt" ? "Programada" : language === "nl" ? "Gepland" : language === "ko" ? "예정" : language === "ar" ? "مجدول" : language === "hu" ? 'Tervezett' : language === "ro" ? 'Programat' : language === "sk" ? 'Naplánované' : language === "bg" ? 'Планирано' : language === "hr" ? 'Planirano' : language === "sl" ? 'Načrtovano' : language === "lt" ? 'Suplanuota' : language === "lv" ? 'Ieplānots' : language === "no" ? 'Planlagt' : language === "fi" ? 'Suunniteltu' : language === "da" ? 'Planlagt' : language === "sv" ? 'Planerad' : language === "pl" ? 'Zaplanowano' : language === "tr" ? 'Planlandı' : language === "ru" ? 'Запланировано' : 'Scheduled',
        color: 'text-blue-600',
        icon: '○'
      };
    }
  };

  if (loading && raceSchedule.length === 0) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
            <p className="text-gray-600">
              {language === 'ja' ? 'F1公式サイトデータを読み込み中...' : language === "zh" ? '正在加载 F1 官方网站数据...' : language === "es" ? "Cargando datos oficiales de F1..." : language === "fr" ? "Chargement des données officielles de la F1..." : language === "de" ? "Offizielle F1-Daten werden geladen..." : language === "it" ? "Caricamento dei dati ufficiali F1..." : language === "pt" ? "Carregando dados oficiais da F1..." : language === "nl" ? "Officiële F1-gegevens laden..." : language === "ko" ? "F1 공식 데이터를 불러오는 중..." : language === "ar" ? "جارٍ تحميل بيانات F1 الرسمية..." : language === "hu" ? 'Hivatalos F1-adatok betöltése...' : language === "ro" ? 'Se încarcă datele oficiale F1...' : language === "sk" ? 'Načítavajú sa oficiálne údaje F1...' : language === "bg" ? 'Зареждане на официални данни за F1...' : language === "hr" ? 'Učitavanje službenih podataka o F1...' : language === "sl" ? 'Nalaganje uradnih podatkov o F1...' : language === "lt" ? 'Įkeliami oficialūs F1 duomenys...' : language === "lv" ? 'Tiek ielādēti oficiālie F1 dati...' : language === "no" ? 'Laster offisielle F1-data...' : language === "fi" ? 'Ladataan virallisia F1-tietoja...' : language === "da" ? 'Indlæser officielle F1-data...' : language === "sv" ? 'Laddar officiella F1-data...' : language === "pl" ? 'Ładowanie oficjalnych danych F1...' : language === "tr" ? 'Resmî F1 verileri yükleniyor...' : language === "ru" ? 'Загрузка официальных данных F1...' : 'Loading F1 Official data...'}
            </p>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md">
            <p className="text-red-500 mb-4">{error}</p>
            <p className="text-sm text-gray-600 mb-4">
              {language === 'ja' 
                ? 'F1公式サイトデータを表示しています。安定性のため静的データを使用しています。' : language === "zh" ? '正在显示 F1 官方网站数据。为保证稳定性，使用静态数据。'
                : language === "es" ? "Mostrando datos del sitio web oficial de F1. Se usan datos estáticos para mayor estabilidad." : language === "fr" ? "Affichage des données du site officiel de la F1. Des données statiques sont utilisées pour plus de stabilité." : language === "de" ? "Es werden Daten der offiziellen F1-Website angezeigt. Für mehr Stabilität werden statische Daten verwendet." : language === "it" ? "Vengono mostrati i dati del sito ufficiale della F1. Per maggiore stabilità vengono utilizzati dati statici." : language === "pt" ? "São exibidos os dados do site oficial da F1. Para maior estabilidade, são usados dados estáticos." : language === "nl" ? "Gegevens van de officiële F1-website worden getoond. Voor stabiliteit worden statische gegevens gebruikt." : language === "ko" ? "F1 공식 웹사이트 데이터를 표시하고 있습니다. 안정성을 위해 정적 데이터를 사용합니다." : language === "ar" ? "يتم عرض بيانات موقع F1 الرسمي. تُستخدم بيانات ثابتة لضمان الاستقرار." : language === "hu" ? 'A hivatalos F1-weboldal adatai jelennek meg. A stabilitás érdekében statikus adatokat használunk.' : language === "ro" ? 'Sunt afișate datele site-ului oficial F1. Pentru stabilitate folosim date statice.' : language === "sk" ? 'Zobrazujú sa údaje z oficiálnej stránky F1. Kvôli stabilite používame statické údaje.' : language === "bg" ? 'Показват се данни от официалния сайт на F1. За стабилност използваме статични данни.' : language === "hr" ? 'Prikazuju se podaci sa službene stranice F1. Radi stabilnosti koristimo statičke podatke.' : language === "sl" ? 'Prikazani so podatki z uradne strani F1. Zaradi stabilnosti uporabljamo statične podatke.' : language === "lt" ? 'Rodomi duomenys iš oficialios F1 svetainės. Stabilumui naudojame statinius duomenis.' : language === "lv" ? 'Tiek rādīti dati no oficiālās F1 vietnes. Stabilitātei izmantojam statiskus datus.' : language === "no" ? 'Data fra den offisielle F1-nettsiden vises. Statiske data brukes for stabilitet.' : language === "fi" ? 'Virallisen F1-verkkosivuston tiedot näytetään. Vakauden vuoksi käytetään staattisia tietoja.' : language === "da" ? 'Data fra den officielle F1-hjemmeside vises. Statiske data bruges for stabilitetens skyld.' : language === "sv" ? 'Data från den officiella F1-webbplatsen visas. Statiska data används för stabilitetens skull.' : language === "pl" ? 'Wyświetlane są dane z oficjalnej strony F1. Dla stabilności używane są dane statyczne.' : language === "tr" ? 'Resmî F1 sitesinin verileri görüntüleniyor. Kararlılık için statik veriler kullanılıyor.' : language === "ru" ? 'Отображаются данные официального сайта F1. Для стабильности используются статические данные.' : 'Displaying F1 Official website data. Using static data for stability.'
              }
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
            >
              {language === 'ja' ? '再読み込み' : language === "zh" ? '重新加载' : language === "es" ? "Recargar" : language === "fr" ? "Recharger" : language === "de" ? "Neu laden" : language === "it" ? "Ricarica" : language === "pt" ? "Recarregar" : language === "nl" ? "Opnieuw laden" : language === "ko" ? "다시 불러오기" : language === "ar" ? "إعادة التحميل" : language === "hu" ? 'Frissítés' : language === "ro" ? 'Actualizează' : language === "sk" ? 'Obnoviť' : language === "bg" ? 'Обнови' : language === "hr" ? 'Osvježi' : language === "sl" ? 'Osveži' : language === "lt" ? 'Atnaujinti' : language === "lv" ? 'Atjaunot' : language === "no" ? 'Oppdater' : language === "fi" ? 'Päivitä' : language === "da" ? 'Opdater' : language === "sv" ? 'Uppdatera' : language === "pl" ? 'Odśwież' : language === "tr" ? 'Yeniden Yükle' : language === "ru" ? 'Перезагрузить' : 'Reload'}
            </button>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6 md:py-8">
          {/* ヘッダー */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-black mb-4">
              {language === 'ja' ? 'F1 DB' : 'F1 DB'}
            </h1>
            <p className="text-gray-600 text-base md:text-lg">
              {language === 'ja' 
                ? 'Formula 1公式サイトから取得した最新データ、レース情報、結果' : language === "zh" ? '来自 Formula 1 官方网站的最新数据、赛事信息与结果'
                : language === "es" ? "Datos recientes de Fórmula 1, información de carreras y resultados del sitio web oficial de F1" : language === "fr" ? "Données récentes de Formule 1, informations sur les courses et résultats du site officiel de la F1" : language === "de" ? "Aktuelle Formel-1-Daten, Renninformationen und Ergebnisse von der offiziellen F1-Website" : language === "it" ? "Dati attuali di Formula 1, informazioni sulle gare e risultati dal sito ufficiale della F1" : language === "pt" ? "Dados atuais de Fórmula 1, informações sobre corridas e resultados do site oficial da F1" : language === "nl" ? "Actuele Formule 1-gegevens, race-informatie en resultaten van de officiële F1-website" : language === "ko" ? "F1 공식 웹사이트의 최신 포뮬러 1 데이터, 레이스 정보와 결과" : language === "ar" ? "أحدث بيانات الفورمولا 1 ومعلومات السباقات والنتائج من موقع F1 الرسمي" : language === "hu" ? 'A legfrissebb Forma–1-adatok, futamrészletek és eredmények a hivatalos F1-weboldalról' : language === "ro" ? 'Cele mai noi date Formula 1, detalii despre curse și rezultate de pe site-ul oficial F1' : language === "sk" ? 'Najnovšie údaje Formuly 1, podrobnosti pretekov a výsledky z oficiálnej stránky F1' : language === "bg" ? 'Най-нови данни за Формула 1, подробности за състезания и резултати от официалния сайт на F1' : language === "hr" ? 'Najnoviji podaci o Formuli 1, detalji utrka i rezultati sa službene stranice F1' : language === "sl" ? 'Najnovejši podatki o Formuli 1, podrobnosti dirk in rezultati z uradne strani F1' : language === "lt" ? 'Naujausi Formulės 1 duomenys, lenktynių detalės ir rezultatai iš oficialios F1 svetainės' : language === "lv" ? 'Jaunākie Formulas 1 dati, sacīkšu detaļas un rezultāti no oficiālās F1 vietnes' : language === "no" ? 'De nyeste Formel 1-dataene, løpsdetaljer og resultater fra den offisielle F1-nettsiden' : language === "fi" ? 'Uusimmat Formula 1 -tiedot, kilpailutiedot ja tulokset viralliselta F1-verkkosivustolta' : language === "da" ? 'Seneste Formel 1-data, løbsoplysninger og resultater fra den officielle F1-hjemmeside' : language === "sv" ? 'Senaste Formel 1-data, loppinformation och resultat från den officiella F1-webbplatsen' : language === "pl" ? 'Najnowsze dane Formuły 1, informacje o wyścigach i wyniki z oficjalnej strony F1' : language === "tr" ? 'Resmî F1 sitesinden en son Formula 1 verileri, yarış bilgileri ve sonuçlar' : language === "ru" ? 'Последние данные Формулы-1, информация о гонках и результаты с официального сайта F1' : 'Latest Formula 1 data, race information, and results from official F1 website'
              }
            </p>
          </div>

          {/* 年選択 */}
          <div className="mb-6">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="px-4 py-2 border border-black/10 rounded-lg bg-white text-black"
            >
              {availableYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* タブナビゲーション */}
          <div className="border-b border-black/10 mb-6">
            <div className="flex space-x-8 rtl:space-x-reverse">
              {[
                { id: 'schedule', label: language === 'ja' ? 'スケジュール' : language === "zh" ? '赛程' : language === "es" ? "Calendario" : language === "fr" ? "Calendrier" : language === "de" ? "Kalender" : language === "it" ? "Calendario" : language === "pt" ? "Calendário" : language === "nl" ? "Kalender" : language === "ko" ? "일정" : language === "ar" ? "الجدول" : language === "hu" ? 'Menetrend' : language === "ro" ? 'Program' : language === "sk" ? 'Program' : language === "bg" ? 'Програма' : language === "hr" ? 'Raspored' : language === "sl" ? 'Urnik' : language === "lt" ? 'Tvarkaraštis' : language === "lv" ? 'Grafiks' : language === "no" ? 'Tidsplan' : language === "fi" ? 'Aikataulu' : language === "da" ? 'Tidsplan' : language === "sv" ? 'Schema' : language === "pl" ? 'Harmonogram' : language === "tr" ? 'Takvim' : language === "ru" ? 'Расписание' : 'Schedule' },
                { id: 'race', label: language === 'ja' ? 'レース詳細' : language === "zh" ? '赛事详情' : language === "es" ? "Detalles de la carrera" : language === "fr" ? "Détails de la course" : language === "de" ? "Renndetails" : language === "it" ? "Dettagli della gara" : language === "pt" ? "Detalhes da corrida" : language === "nl" ? "Racedetails" : language === "ko" ? "레이스 상세" : language === "ar" ? "تفاصيل السباق" : language === "hu" ? 'Futam részletei' : language === "ro" ? 'Detalii cursă' : language === "sk" ? 'Podrobnosti pretekov' : language === "bg" ? 'Подробности за състезанието' : language === "hr" ? 'Detalji utrke' : language === "sl" ? 'Podrobnosti dirke' : language === "lt" ? 'Lenktynių detalės' : language === "lv" ? 'Sacīkšu detaļas' : language === "no" ? 'Løpsdetaljer' : language === "fi" ? 'Kilpailun tiedot' : language === "da" ? 'Løbsdetaljer' : language === "sv" ? 'Loppdetaljer' : language === "pl" ? 'Szczegóły wyścigu' : language === "tr" ? 'Yarış Ayrıntıları' : language === "ru" ? 'Подробности гонки' : 'Race Details' },
                { id: 'results', label: language === 'ja' ? '結果' : language === "zh" ? '结果' : language === "es" ? "Resultados" : language === "fr" ? "Résultats" : language === "de" ? "Ergebnisse" : language === "it" ? "Risultati" : language === "pt" ? "Resultados" : language === "nl" ? "Resultaten" : language === "ko" ? "결과" : language === "ar" ? "النتائج" : language === "hu" ? 'Eredmények' : language === "ro" ? 'Rezultate' : language === "sk" ? 'Výsledky' : language === "bg" ? 'Резултати' : language === "hr" ? 'Rezultati' : language === "sl" ? 'Rezultati' : language === "lt" ? 'Rezultatai' : language === "lv" ? 'Rezultāti' : language === "no" ? 'Resultater' : language === "fi" ? 'Tulokset' : language === "da" ? 'Resultater' : language === "sv" ? 'Resultat' : language === "pl" ? 'Wyniki' : language === "tr" ? 'Sonuçlar' : language === "ru" ? 'Результаты' : 'Results' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-3 px-1 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-black text-black font-black'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                  disabled={tab.id !== 'schedule' && !selectedRace}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* スケジュールタブ */}
          {activeTab === 'schedule' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-black mb-4">
                {selectedYear} {language === 'ja' ? 'F1シーズンスケジュール' : language === "zh" ? 'F1 赛季赛程' : language === "es" ? "Calendario de la temporada de F1" : language === "fr" ? "Calendrier de la saison de F1" : language === "de" ? "F1-Saisonkalender" : language === "it" ? "Calendario della stagione di F1" : language === "pt" ? "Calendário da temporada de F1" : language === "nl" ? "F1-seizoenskalender" : language === "ko" ? "F1 시즌 일정" : language === "ar" ? "جدول موسم F1" : language === "hu" ? 'F1-szezon menetrendje' : language === "ro" ? 'Programul sezonului F1' : language === "sk" ? 'Program sezóny F1' : language === "bg" ? 'Програма на сезона във F1' : language === "hr" ? 'Raspored sezone F1' : language === "sl" ? 'Urnik sezone F1' : language === "lt" ? 'F1 sezono tvarkaraštis' : language === "lv" ? 'F1 sezonas grafiks' : language === "no" ? 'Tidsplan for F1-sesongen' : language === "fi" ? 'F1-kauden aikataulu' : language === "da" ? 'F1-sæsonens tidsplan' : language === "sv" ? 'F1-säsongens schema' : language === "pl" ? 'Harmonogram sezonu F1' : language === "tr" ? 'Formula 1 Sezon Takvimi' : language === "ru" ? 'Расписание сезона Формулы-1' : 'F1 Season Schedule'}
              </h2>
              <div className="grid gap-4">
                {raceSchedule.map((race) => {
                  const raceStatus = getRaceStatus(race);
                  return (
                    <div
                      key={`${selectedYear}-${race.round}`}
                      onClick={() => handleRaceSelect(race)}
                      className="border border-black/10 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 rtl:space-x-reverse mb-2">
                            <span className={`text-lg font-black ${raceStatus.color}`}>
                              {raceStatus.icon}
                            </span>
                            <h3 className="font-black text-lg">{race.name}</h3>
                            <span className={`text-sm font-medium ${raceStatus.color}`}>
                              {raceStatus.status}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm mb-1">
                            {race.location} • {race.country}
                          </p>
                          {race.results && race.results.length > 0 && (
                            <p className="text-sm text-gray-500">
                              {language === 'ja' ? '優勝: ' : language === "zh" ? '冠军：' : language === "es" ? "Ganador: " : language === "fr" ? "Vainqueur : " : language === "de" ? "Sieger: " : language === "it" ? "Vincitore: " : language === "pt" ? "Vencedor: " : language === "nl" ? "Winnaar: " : language === "ko" ? "우승자: " : language === "ar" ? "الفائز: " : language === "hu" ? 'Győztes: ' : language === "ro" ? 'Câștigător: ' : language === "sk" ? 'Víťaz: ' : language === "bg" ? 'Победител: ' : language === "hr" ? 'Pobjednik: ' : language === "sl" ? 'Zmagovalec: ' : language === "lt" ? 'Nugalėtojas: ' : language === "lv" ? 'Uzvarētājs: ' : language === "no" ? 'Vinner: ' : language === "fi" ? 'Voittaja: ' : language === "da" ? 'Vinder: ' : language === "sv" ? 'Vinnare: ' : language === "pl" ? 'Zwycięzca: ' : language === "tr" ? 'Kazanan: ' : language === "ru" ? 'Победитель: ' : 'Winner: '}
                              {race.results[0].name} ({race.results[0].code})
                            </p>
                          )}
                        </div>
                        <div className="mt-2 md:mt-0 text-end">
                          <p className="text-sm text-gray-500">
                            Round {race.round}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatDate(race.date)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* レース詳細タブ */}
          {activeTab === 'race' && selectedRace && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black mb-2">{selectedRace.name}</h2>
                <p className="text-gray-600">
                  {selectedRace.location} • {selectedRace.country}
                </p>
                <p className="text-gray-500 text-sm">
                  Round {selectedRace.round} • {formatDate(selectedRace.date)}
                </p>
                <div className="mt-2">
                  <a 
                    href={selectedRace.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm underline"
                  >
                    {language === 'ja' ? '公式サイトで見る' : language === "zh" ? '在官方网站查看' : language === "es" ? "Ver en el sitio oficial" : language === "fr" ? "Voir sur le site officiel" : language === "de" ? "Auf der offiziellen Website ansehen" : language === "it" ? "Vedi sul sito ufficiale" : language === "pt" ? "Ver no site oficial" : language === "nl" ? "Bekijken op officiële site" : language === "ko" ? "공식 사이트에서 보기" : language === "ar" ? "عرض في الموقع الرسمي" : language === "hu" ? 'Megtekintés a hivatalos weboldalon' : language === "ro" ? 'Vezi pe site-ul oficial' : language === "sk" ? 'Pozrieť na oficiálnej stránke' : language === "bg" ? 'Виж на официалния сайт' : language === "hr" ? 'Pogledaj na službenoj stranici' : language === "sl" ? 'Oglej si na uradni strani' : language === "lt" ? 'Peržiūrėti oficialioje svetainėje' : language === "lv" ? 'Skatīt oficiālajā vietnē' : language === "no" ? 'Vis på den offisielle nettsiden' : language === "fi" ? 'Näytä virallisella verkkosivustolla' : language === "da" ? 'Vis på den officielle hjemmeside' : language === "sv" ? 'Visa på den officiella webbplatsen' : language === "pl" ? 'Zobacz na oficjalnej stronie' : language === "tr" ? 'Resmî Sitede Görüntüle' : language === "ru" ? 'Смотреть на официальном сайте' : 'View on Official Site'}
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-black text-lg mb-3">
                  {language === 'ja' ? 'レース情報' : language === "zh" ? '赛事信息' : language === "es" ? "Información de la carrera" : language === "fr" ? "Informations sur la course" : language === "de" ? "Renninformationen" : language === "it" ? "Informazioni sulla gara" : language === "pt" ? "Informações da corrida" : language === "nl" ? "Race-informatie" : language === "ko" ? "레이스 정보" : language === "ar" ? "معلومات السباق" : language === "hu" ? 'Futam részletei' : language === "ro" ? 'Detalii cursă' : language === "sk" ? 'Podrobnosti pretekov' : language === "bg" ? 'Подробности за състезанието' : language === "hr" ? 'Detalji utrke' : language === "sl" ? 'Podrobnosti dirke' : language === "lt" ? 'Lenktynių detalės' : language === "lv" ? 'Sacīkšu detaļas' : language === "no" ? 'Løpsdetaljer' : language === "fi" ? 'Kilpailun tiedot' : language === "da" ? 'Løbsoplysninger' : language === "sv" ? 'Loppinformation' : language === "pl" ? 'Informacje o wyścigu' : language === "tr" ? 'Yarış Bilgileri' : language === "ru" ? 'Информация о гонке' : 'Race Information'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium">{language === 'ja' ? '開催日' : language === "zh" ? '比赛日期' : language === "es" ? "Fecha" : language === "fr" ? "Date" : language === "de" ? "Datum" : language === "it" ? "Data" : language === "pt" ? "Data" : language === "nl" ? "Datum" : language === "ko" ? "날짜" : language === "ar" ? "التاريخ" : language === "hu" ? 'Dátum' : language === "ro" ? 'Data' : language === "sk" ? 'Dátum' : language === "bg" ? 'Дата' : language === "hr" ? 'Datum' : language === "sl" ? 'Datum' : language === "lt" ? 'Data' : language === "lv" ? 'Datums' : language === "no" ? 'Dato' : language === "fi" ? 'Päivämäärä' : language === "da" ? 'Dato' : language === "sv" ? 'Datum' : language === "pl" ? 'Data' : language === "tr" ? 'Tarih' : language === "ru" ? 'Дата' : 'Date'}</p>
                    <p className="text-gray-600">{formatDate(selectedRace.date)}</p>
                  </div>
                  <div>
                    <p className="font-medium">{language === 'ja' ? '場所' : language === "zh" ? '地点' : language === "es" ? "Lugar" : language === "fr" ? "Lieu" : language === "de" ? "Ort" : language === "it" ? "Luogo" : language === "pt" ? "Local" : language === "nl" ? "Locatie" : language === "ko" ? "장소" : language === "ar" ? "المكان" : language === "hu" ? 'Helyszín' : language === "ro" ? 'Locație' : language === "sk" ? 'Miesto' : language === "bg" ? 'Място' : language === "hr" ? 'Mjesto' : language === "sl" ? 'Kraj' : language === "lt" ? 'Vieta' : language === "lv" ? 'Vieta' : language === "no" ? 'Sted' : language === "fi" ? 'Paikka' : language === "da" ? 'Sted' : language === "sv" ? 'Plats' : language === "pl" ? 'Miejsce' : language === "tr" ? 'Konum' : language === "ru" ? 'Место' : 'Location'}</p>
                    <p className="text-gray-600">{selectedRace.location}</p>
                  </div>
                  <div>
                    <p className="font-medium">{language === 'ja' ? '国' : language === "zh" ? '国家' : language === "es" ? "País" : language === "fr" ? "Pays" : language === "de" ? "Land" : language === "it" ? "Paese" : language === "pt" ? "País" : language === "nl" ? "Land" : language === "ko" ? "국가" : language === "ar" ? "الدولة" : language === "hu" ? 'Ország' : language === "ro" ? 'Țară' : language === "sk" ? 'Krajina' : language === "bg" ? 'Държава' : language === "hr" ? 'Država' : language === "sl" ? 'Država' : language === "lt" ? 'Šalis' : language === "lv" ? 'Valsts' : language === "no" ? 'Land' : language === "fi" ? 'Maa' : language === "da" ? 'Land' : language === "sv" ? 'Land' : language === "pl" ? 'Kraj' : language === "tr" ? 'Ülke' : language === "ru" ? 'Страна' : 'Country'}</p>
                    <p className="text-gray-600">{selectedRace.country}</p>
                  </div>
                  <div>
                    <p className="font-medium">{language === 'ja' ? 'ラウンド' : language === "zh" ? '分站' : language === "es" ? "Ronda" : language === "fr" ? "Manche" : language === "de" ? "Runde" : language === "it" ? "Round" : language === "pt" ? "Etapa" : language === "nl" ? "Ronde" : language === "ko" ? "라운드" : language === "ar" ? "الجولة" : language === "hu" ? 'Forduló' : language === "ro" ? 'Etapă' : language === "sk" ? 'Kolo' : language === "bg" ? 'Обиколка' : language === "hr" ? 'Krug' : language === "sl" ? 'Krog' : language === "lt" ? 'Ratas' : language === "lv" ? 'Aplis' : language === "no" ? 'Runde' : language === "fi" ? 'Kierros' : language === "da" ? 'Runde' : language === "sv" ? 'Omgång' : language === "pl" ? 'Runda' : language === "tr" ? 'Yarış' : language === "ru" ? 'Этап' : 'Round'}</p>
                    <p className="text-gray-600">{selectedRace.round}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 結果タブ */}
          {activeTab === 'results' && selectedRace && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black">
                {language === 'ja' ? 'レース結果' : language === "zh" ? '比赛结果' : language === "es" ? "Resultados de la carrera" : language === "fr" ? "Résultats de la course" : language === "de" ? "Rennergebnisse" : language === "it" ? "Risultati della gara" : language === "pt" ? "Resultados da corrida" : language === "nl" ? "Raceresultaten" : language === "ko" ? "레이스 결과" : language === "ar" ? "نتائج السباق" : language === "hu" ? 'Futameredmények' : language === "ro" ? 'Rezultatele cursei' : language === "sk" ? 'Výsledky pretekov' : language === "bg" ? 'Резултати от състезанието' : language === "hr" ? 'Rezultati utrke' : language === "sl" ? 'Rezultati dirke' : language === "lt" ? 'Lenktynių rezultatai' : language === "lv" ? 'Sacīkšu rezultāti' : language === "no" ? 'Løpsresultater' : language === "fi" ? 'Kilpailutulokset' : language === "da" ? 'Løbsresultater' : language === "sv" ? 'Loppresultat' : language === "pl" ? 'Wyniki wyścigu' : language === "tr" ? 'Yarış Sonuçları' : language === "ru" ? 'Результаты гонки' : 'Race Results'}
              </h2>
              
              {selectedRace.results && selectedRace.results.length > 0 ? (
                <div className="space-y-4">
                  {/* 表彰台 */}
                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg">
                    <h3 className="font-black text-lg mb-4">
                      {language === 'ja' ? '表彰台' : language === "zh" ? '领奖台' : language === "es" ? "Podio" : language === "fr" ? "Podium" : language === "de" ? "Podium" : language === "it" ? "Podio" : language === "pt" ? "Pódio" : language === "nl" ? "Podium" : language === "ko" ? "포디움" : language === "ar" ? "منصة التتويج" : language === "hu" ? 'Dobogó' : language === "ro" ? 'Podium' : language === "sk" ? 'Pódium' : language === "bg" ? 'Подиум' : language === "hr" ? 'Podij' : language === "sl" ? 'Stopničke' : language === "lt" ? 'Podiumas' : language === "lv" ? 'Pjedestāls' : language === "no" ? 'Podium' : language === "fi" ? 'Palkintokoroke' : language === "da" ? 'Podium' : language === "sv" ? 'Podium' : language === "pl" ? 'Podium' : language === "tr" ? 'Podyum' : language === "ru" ? 'Подиум' : 'Podium'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* 1位 */}
                      <div className="text-center">
                        <div className="text-4xl mb-2">🥇</div>
                        <div className="font-black text-lg">{selectedRace.results[0].name}</div>
                        <div className="text-sm text-gray-600">{selectedRace.results[0].code}</div>
                        <div className="text-sm font-medium">{selectedRace.results[0].time}</div>
                        <div className="text-xs text-gray-500">{selectedRace.results[0].team}</div>
                        <div className="text-xs font-medium text-gray-700">{selectedRace.results[0].points} pts</div>
                      </div>
                      
                      {/* 2位 */}
                      {selectedRace.results[1] && (
                        <div className="text-center">
                          <div className="text-4xl mb-2">🥈</div>
                          <div className="font-black text-lg">{selectedRace.results[1].name}</div>
                          <div className="text-sm text-gray-600">{selectedRace.results[1].code}</div>
                          <div className="text-sm font-medium">{selectedRace.results[1].time}</div>
                          <div className="text-xs text-gray-500">{selectedRace.results[1].team}</div>
                          <div className="text-xs font-medium text-gray-700">{selectedRace.results[1].points} pts</div>
                        </div>
                      )}
                      
                      {/* 3位 */}
                      {selectedRace.results[2] && (
                        <div className="text-center">
                          <div className="text-4xl mb-2">🥉</div>
                          <div className="font-black text-lg">{selectedRace.results[2].name}</div>
                          <div className="text-sm text-gray-600">{selectedRace.results[2].code}</div>
                          <div className="text-sm font-medium">{selectedRace.results[2].time}</div>
                          <div className="text-xs text-gray-500">{selectedRace.results[2].team}</div>
                          <div className="text-xs font-medium text-gray-700">{selectedRace.results[2].points} pts</div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 完全な結果リスト */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="font-black text-lg mb-4">
                      {language === 'ja' ? '完全な結果' : language === "zh" ? '完整结果' : language === "es" ? "Resultados completos" : language === "fr" ? "Résultats complets" : language === "de" ? "Vollständige Ergebnisse" : language === "it" ? "Risultati completi" : language === "pt" ? "Resultados completos" : language === "nl" ? "Volledige resultaten" : language === "ko" ? "전체 결과" : language === "ar" ? "النتائج الكاملة" : language === "hu" ? 'Teljes eredmények' : language === "ro" ? 'Rezultate complete' : language === "sk" ? 'Úplné výsledky' : language === "bg" ? 'Пълни резултати' : language === "hr" ? 'Potpuni rezultati' : language === "sl" ? 'Celotni rezultati' : language === "lt" ? 'Visi rezultatai' : language === "lv" ? 'Visi rezultāti' : language === "no" ? 'Fullstendige resultater' : language === "fi" ? 'Täydelliset tulokset' : language === "da" ? 'Fuldstændige resultater' : language === "sv" ? 'Fullständiga resultat' : language === "pl" ? 'Pełne wyniki' : language === "tr" ? 'Tüm Sonuçlar' : language === "ru" ? 'Полные результаты' : 'Full Results'}
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-start py-2 px-3">Pos</th>
                            <th className="text-start py-2 px-3">Driver</th>
                            <th className="text-start py-2 px-3">Team</th>
                            <th className="text-start py-2 px-3">Time</th>
                            <th className="text-start py-2 px-3">Points</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedRace.results.map((result) => (
                            <tr key={result.position} className="border-b border-gray-100 hover:bg-gray-100">
                              <td className="py-2 px-3 font-medium">{result.position}</td>
                              <td className="py-2 px-3">
                                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                  <span className="font-medium">{result.name}</span>
                                  <span className="text-gray-500 text-xs">({result.code})</span>
                                </div>
                              </td>
                              <td className="py-2 px-3 text-gray-600">{result.team}</td>
                              <td className="py-2 px-3 text-gray-600">{result.time}</td>
                              <td className="py-2 px-3 font-medium">{result.points}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">
                    {language === 'ja' ? 'このレースはまだ開催されていません' : language === "zh" ? '这场比赛尚未举行' : language === "es" ? "Esta carrera aún no se ha celebrado" : language === "fr" ? "Cette course n’a pas encore eu lieu" : language === "de" ? "Dieses Rennen hat noch nicht stattgefunden" : language === "it" ? "Questa gara non si è ancora svolta" : language === "pt" ? "Esta corrida ainda não aconteceu" : language === "nl" ? "Deze race is nog niet verreden" : language === "ko" ? "이 레이스는 아직 열리지 않았습니다" : language === "ar" ? "لم يُقم هذا السباق بعد" : language === "hu" ? 'Ezt a futamot még nem rendezték meg' : language === "ro" ? 'Această cursă nu a avut loc încă' : language === "sk" ? 'Tieto preteky sa ešte nekonali' : language === "bg" ? 'Това състезание все още не се е провело' : language === "hr" ? 'Ova se utrka još nije održala' : language === "sl" ? 'Ta dirka še ni potekala' : language === "lt" ? 'Šios lenktynės dar neįvyko' : language === "lv" ? 'Šīs sacīkstes vēl nav notikušas' : language === "no" ? 'Dette løpet er ikke kjørt ennå' : language === "fi" ? 'Tätä kilpailua ei ole vielä ajettu' : language === "da" ? 'Dette løb er endnu ikke kørt' : language === "sv" ? 'Detta lopp har ännu inte körts' : language === "pl" ? 'Ten wyścig jeszcze się nie odbył' : language === "tr" ? 'Bu yarış henüz yapılmadı' : language === "ru" ? 'Эта гонка ещё не состоялась' : 'This race has not been held yet'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
