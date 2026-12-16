"use client";

import { useState, useEffect } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import { fastF1Api, type FastF1Race, type FastF1Driver, type FastF1Result } from "@/lib/fastf1-api";

export default function F1FastClient() {
  const { language, t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [raceSchedule, setRaceSchedule] = useState<FastF1Race[]>([]);
  const [selectedRace, setSelectedRace] = useState<FastF1Race | null>(null);
  const [drivers, setDrivers] = useState<FastF1Driver[]>([]);
  const [results, setResults] = useState<FastF1Result[]>([]);
  const [activeTab, setActiveTab] = useState<'schedule' | 'race' | 'drivers' | 'results'>('schedule');

  // レーススケジュールを取得
  useEffect(() => {
    const fetchRaceSchedule = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching race schedule for year:', selectedYear);
        const schedule = await fastF1Api.getRaceSchedule(selectedYear);
        console.log('Race schedule received:', schedule.length);
        setRaceSchedule(schedule);
      } catch (err) {
        console.error('Error fetching race schedule:', err);
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setError(`${language === 'ja' ? 'データの取得に失敗しました: ' : language === "zh" ? '获取数据失败：' : language === "es" ? "Error al obtener los datos: " : language === "fr" ? "Erreur lors de la récupération des données : " : language === "de" ? "Fehler beim Laden der Daten: " : language === "it" ? "Errore durante il caricamento dei dati: " : language === "pt" ? "Erro ao carregar os dados: " : language === "nl" ? "Fout bij het laden van gegevens: " : language === "ko" ? "데이터를 불러오지 못했습니다: " : language === "ar" ? "فشل تحميل البيانات: " : language === "hu" ? 'Nem sikerült lekérni az adatokat: ' : language === "ro" ? 'Nu s-au putut obține datele: ' : language === "sk" ? 'Nepodarilo sa získať údaje: ' : language === "bg" ? 'Неуспешно получаване на данни: ' : language === "hr" ? 'Dohvaćanje podataka nije uspjelo: ' : language === "sl" ? 'Pridobivanje podatkov ni uspelo: ' : language === "lt" ? 'Duomenų gauti nepavyko: ' : language === "lv" ? 'Neizdevās iegūt datus: ' : language === "no" ? 'Kunne ikke hente data: ' : language === "fi" ? 'Tietojen haku epäonnistui: ' : language === "da" ? 'Kunne ikke hente data: ' : language === "sv" ? 'Det gick inte att hämta data: ' : language === "pl" ? 'Nie udało się pobrać danych: ' : language === "tr" ? 'Veriler yüklenemedi: ' : language === "ru" ? 'Не удалось загрузить данные: ' : 'Failed to fetch data: '}${errorMessage}`);
      } finally {
        setLoading(false);
      }
    };

    fetchRaceSchedule();
  }, [selectedYear, language]);

  // 選択されたレースの詳細を取得
  useEffect(() => {
    if (selectedRace) {
      const fetchRaceDetails = async () => {
        try {
          setLoading(true);
          setError(null);
          console.log('Fetching race details for:', selectedRace.name);
          
          const [raceDrivers, raceResults] = await Promise.all([
            fastF1Api.getDrivers(selectedYear, selectedRace.round),
            fastF1Api.getRaceResults(selectedYear, selectedRace.round),
          ]);
          
          console.log('Drivers received:', raceDrivers.length);
          console.log('Results received:', raceResults.length);
          
          setDrivers(raceDrivers);
          setResults(raceResults);
        } catch (err) {
          console.error('Error fetching race details:', err);
          const errorMessage = err instanceof Error ? err.message : 'Unknown error';
          setError(`${language === 'ja' ? '詳細データの取得に失敗しました: ' : language === "zh" ? '获取详细数据失败：' : language === "es" ? "Error al obtener los detalles de la carrera: " : language === "fr" ? "Erreur lors de la récupération des détails de la course : " : language === "de" ? "Fehler beim Laden der Renndetails: " : language === "it" ? "Errore durante il caricamento dei dettagli della gara: " : language === "pt" ? "Erro ao carregar os detalhes da corrida: " : language === "nl" ? "Fout bij het laden van racedetails: " : language === "ko" ? "레이스 상세 정보를 불러오지 못했습니다: " : language === "ar" ? "فشل تحميل تفاصيل السباق: " : language === "hu" ? 'Nem sikerült lekérni a futam részleteit: ' : language === "ro" ? 'Nu s-au putut obține detaliile cursei: ' : language === "sk" ? 'Nepodarilo sa získať podrobnosti pretekov: ' : language === "bg" ? 'Неуспешно получаване на подробности за състезанието: ' : language === "hr" ? 'Dohvaćanje detalja utrke nije uspjelo: ' : language === "sl" ? 'Pridobivanje podrobnosti dirke ni uspelo: ' : language === "lt" ? 'Lenktynių detalių gauti nepavyko: ' : language === "lv" ? 'Neizdevās iegūt sacīkšu detaļas: ' : language === "no" ? 'Kunne ikke hente løpsdetaljer: ' : language === "fi" ? 'Kilpailun tietojen haku epäonnistui: ' : language === "da" ? 'Kunne ikke hente løbsdetaljerne: ' : language === "sv" ? 'Det gick inte att hämta loppdetaljerna: ' : language === "pl" ? 'Nie udało się pobrać szczegółów wyścigu: ' : language === "tr" ? 'Yarış ayrıntıları yüklenemedi: ' : language === "ru" ? 'Не удалось загрузить подробности гонки: ' : 'Failed to fetch race details: '}${errorMessage}`);
        } finally {
          setLoading(false);
        }
      };

      fetchRaceDetails();
    }
  }, [selectedRace, selectedYear, language]);

  const handleRaceSelect = (race: FastF1Race) => {
    setSelectedRace(race);
    setActiveTab('race');
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'TBD';
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ja' ? 'ja-JP' : language === "zh" ? 'zh-CN' : language === "es" ? "es-ES" : language === "fr" ? "fr-FR" : language === "de" ? "de-DE" : language === "it" ? "it-IT" : language === "pt" ? "pt-BR" : language === "nl" ? "nl-NL" : language === "ko" ? "ko-KR" : language === "ar" ? "ar-EG" : language === "hu" ? 'hu-HU' : language === "ro" ? 'ro-RO' : language === "sk" ? 'sk-SK' : language === "bg" ? 'bg-BG' : language === "hr" ? 'hr-HR' : language === "sl" ? 'sl-SI' : language === "lt" ? 'lt-LT' : language === "lv" ? 'lv-LV' : language === "no" ? 'nb-NO' : language === "fi" ? 'fi-FI' : language === "da" ? 'da-DK' : language === "sv" ? 'sv-SE' : language === "pl" ? 'pl-PL' : language === "tr" ? 'tr-TR' : language === "ru" ? 'ru-RU' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading && raceSchedule.length === 0) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
            <p className="text-gray-600">
              {language === 'ja' ? 'F1データを読み込み中...' : language === "zh" ? '正在加载 F1 数据...' : language === "es" ? "Cargando datos de F1..." : language === "fr" ? "Chargement des données F1..." : language === "de" ? "F1-Daten werden geladen..." : language === "it" ? "Caricamento dei dati F1..." : language === "pt" ? "Carregando dados da F1..." : language === "nl" ? "F1-gegevens laden..." : language === "ko" ? "F1 데이터를 불러오는 중..." : language === "ar" ? "جارٍ تحميل بيانات F1..." : language === "hu" ? 'F1-adatok betöltése...' : language === "ro" ? 'Se încarcă datele F1...' : language === "sk" ? 'Načítavajú sa údaje F1...' : language === "bg" ? 'Зареждане на данни за F1...' : language === "hr" ? 'Učitavanje podataka o F1...' : language === "sl" ? 'Nalaganje podatkov o F1...' : language === "lt" ? 'Įkeliami F1 duomenys...' : language === "lv" ? 'Tiek ielādēti F1 dati...' : language === "no" ? 'Laster F1-data...' : language === "fi" ? 'Ladataan F1-tietoja...' : language === "da" ? 'Indlæser F1-data...' : language === "sv" ? 'Laddar F1-data...' : language === "pl" ? 'Ładowanie danych F1...' : language === "tr" ? 'F1 verileri yükleniyor...' : language === "ru" ? 'Загрузка данных F1...' : 'Loading F1 data...'}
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
                ? '現在静的データを表示しています。リアルタイムデータは利用できません。' : language === "zh" ? '正在显示静态数据，实时数据暂不可用。'
                : language === "es" ? "Actualmente se muestran datos estáticos. Los datos en tiempo real no están disponibles." : language === "fr" ? "Des données statiques sont actuellement affichées. Les données en temps réel ne sont pas disponibles." : language === "de" ? "Derzeit werden statische Daten angezeigt. Echtzeitdaten sind nicht verfügbar." : language === "it" ? "Al momento vengono mostrati dati statici. I dati in tempo reale non sono disponibili." : language === "pt" ? "No momento, são exibidos dados estáticos. Os dados em tempo real não estão disponíveis." : language === "nl" ? "Momenteel worden statische gegevens getoond. Realtime gegevens zijn niet beschikbaar." : language === "ko" ? "현재 정적 데이터를 표시하고 있습니다. 실시간 데이터를 이용할 수 없습니다." : language === "ar" ? "يتم عرض بيانات ثابتة حاليًا. البيانات المباشرة غير متاحة." : language === "hu" ? 'Jelenleg statikus adatok jelennek meg. Valós idejű adatok nem érhetők el.' : language === "ro" ? 'În prezent sunt afișate date statice. Datele în timp real nu sunt disponibile.' : language === "sk" ? 'Momentálne sa zobrazujú statické údaje. Údaje v reálnom čase nie sú dostupné.' : language === "bg" ? 'В момента се показват статични данни. Данни в реално време не са налични.' : language === "hr" ? 'Trenutačno se prikazuju statički podaci. Podaci u stvarnom vremenu nisu dostupni.' : language === "sl" ? 'Trenutno so prikazani statični podatki. Podatki v realnem času niso na voljo.' : language === "lt" ? 'Šiuo metu rodomi statiniai duomenys. Realaus laiko duomenys neprieinami.' : language === "lv" ? 'Pašlaik tiek rādīti statiski dati. Reāllaika dati nav pieejami.' : language === "no" ? 'Statiske data vises for øyeblikket. Sanntidsdata er ikke tilgjengelig.' : language === "fi" ? 'Tällä hetkellä näytetään staattiset tiedot. Reaaliaikaisia tietoja ei ole saatavilla.' : language === "da" ? 'Statiske data vises i øjeblikket. Realtidsdata er ikke tilgængelige.' : language === "sv" ? 'Statiska data visas för närvarande. Realtidsdata är inte tillgängliga.' : language === "pl" ? 'Obecnie wyświetlane są dane statyczne. Dane w czasie rzeczywistym są niedostępne.' : language === "tr" ? 'Şu anda statik veriler görüntüleniyor. Gerçek zamanlı veriler kullanılamıyor.' : language === "ru" ? 'Сейчас отображаются статические данные. Данные в реальном времени недоступны.' : 'Currently displaying static data. Real-time data is not available.'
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
                ? 'Formula 1の最新データ、ドライバー情報、レース結果（静的データ）' : language === "zh" ? 'Formula 1 最新数据、车手信息与比赛结果（静态数据）'
                : language === "es" ? "Datos recientes de Fórmula 1, información de pilotos y resultados de carreras (datos estáticos)" : language === "fr" ? "Données récentes de Formule 1, informations sur les pilotes et résultats de course (données statiques)" : language === "de" ? "Aktuelle Formel-1-Daten, Fahrerinformationen und Rennergebnisse (statische Daten)" : language === "it" ? "Dati attuali di Formula 1, informazioni sui piloti e risultati delle gare (dati statici)" : language === "pt" ? "Dados atuais de Fórmula 1, informações sobre pilotos e resultados de corridas (dados estáticos)" : language === "nl" ? "Actuele Formule 1-gegevens, coureursinformatie en racersultaten (statische gegevens)" : language === "ko" ? "최신 포뮬러 1 데이터, 드라이버 정보, 레이스 결과 (정적 데이터)" : language === "ar" ? "أحدث بيانات الفورمولا 1 ومعلومات السائقين ونتائج السباقات (بيانات ثابتة)" : language === "hu" ? 'A legfrissebb Forma–1-adatok, versenyzői adatok és futameredmények (statikus adatok)' : language === "ro" ? 'Cele mai noi date Formula 1, date despre piloți și rezultate ale curselor (date statice)' : language === "sk" ? 'Najnovšie údaje Formuly 1, údaje o jazdcoch a výsledky pretekov (statické údaje)' : language === "bg" ? 'Най-нови данни за Формула 1, данни за пилоти и резултати от състезания (статични данни)' : language === "hr" ? 'Najnoviji podaci o Formuli 1, podaci o vozačima i rezultati utrka (statički podaci)' : language === "sl" ? 'Najnovejši podatki o Formuli 1, podatki o dirkačih in rezultati dirk (statični podatki)' : language === "lt" ? 'Naujausi Formulės 1 duomenys, lenktynininkų informacija ir lenktynių rezultatai (statiniai duomenys)' : language === "lv" ? 'Jaunākie Formulas 1 dati, informācija par pilotiem un sacīkšu rezultāti (statiski dati)' : language === "no" ? 'De nyeste Formel 1-dataene, førerdata og løpsresultater (statiske data)' : language === "fi" ? 'Uusimmat Formula 1 -tiedot, kuljettajatiedot ja kilpailutulokset (staattiset tiedot)' : language === "da" ? 'Seneste Formel 1-data, køreroplysninger og løbsresultater (statiske data)' : language === "sv" ? 'Senaste Formel 1-data, förarinformation och loppresultat (statiska data)' : language === "pl" ? 'Najnowsze dane Formuły 1, informacje o kierowcach i wyniki wyścigów (dane statyczne)' : language === "tr" ? 'En son Formula 1 verileri, pilot bilgileri ve yarış sonuçları (statik veriler)' : language === "ru" ? 'Последние данные Формулы-1, информация о пилотах и результаты гонок (статические данные)' : 'Latest Formula 1 data, driver information, and race results (static data)'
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
              {[2024, 2023, 2025].map(year => (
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
                { id: 'drivers', label: language === 'ja' ? 'ドライバー' : language === "zh" ? '车手' : language === "es" ? "Pilotos" : language === "fr" ? "Pilotes" : language === "de" ? "Fahrer" : language === "it" ? "Pilota" : language === "pt" ? "Piloto" : language === "nl" ? "Coureur" : language === "ko" ? "드라이버" : language === "ar" ? "السائق" : language === "hu" ? 'Versenyző' : language === "ro" ? 'Pilot' : language === "sk" ? 'Jazdec' : language === "bg" ? 'Пилот' : language === "hr" ? 'Vozač' : language === "sl" ? 'Dirkač' : language === "lt" ? 'Lenktynininkas' : language === "lv" ? 'Pilots' : language === "no" ? 'Fører' : language === "fi" ? 'Kuljettaja' : language === "da" ? 'Kører' : language === "sv" ? 'Förare' : language === "pl" ? 'Kierowcy' : language === "tr" ? 'Pilotlar' : language === "ru" ? 'Пилоты' : 'Drivers' },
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
                {raceSchedule.map((race) => (
                  <div
                    key={race.meeting_key}
                    onClick={() => handleRaceSelect(race)}
                    className="border border-black/10 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <h3 className="font-black text-lg mb-1">{race.name}</h3>
                        <p className="text-gray-600 text-sm">
                          {race.location} • {race.country}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          {race.circuit}
                        </p>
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
                ))}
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
                  {selectedRace.circuit} • Round {selectedRace.round}
                </p>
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
                    <p className="font-medium">{language === 'ja' ? 'サーキット' : language === "zh" ? '赛道' : language === "es" ? "Circuito" : language === "fr" ? "Circuit" : language === "de" ? "Rennstrecke" : language === "it" ? "Circuito" : language === "pt" ? "Circuito" : language === "nl" ? "Circuit" : language === "ko" ? "서킷" : language === "ar" ? "الحلبة" : language === "hu" ? 'Pálya' : language === "ro" ? 'Circuit' : language === "sk" ? 'Okruh' : language === "bg" ? 'Писта' : language === "hr" ? 'Staza' : language === "sl" ? 'Steza' : language === "lt" ? 'Trasa' : language === "lv" ? 'Trase' : language === "no" ? 'Bane' : language === "fi" ? 'Rata' : language === "da" ? 'Bane' : language === "sv" ? 'Bana' : language === "pl" ? 'Tor' : language === "tr" ? 'Pist' : language === "ru" ? 'Трасса' : 'Circuit'}</p>
                    <p className="text-gray-600">{selectedRace.circuit}</p>
                  </div>
                  <div>
                    <p className="font-medium">{language === 'ja' ? '場所' : language === "zh" ? '地点' : language === "es" ? "Lugar" : language === "fr" ? "Lieu" : language === "de" ? "Ort" : language === "it" ? "Luogo" : language === "pt" ? "Local" : language === "nl" ? "Locatie" : language === "ko" ? "장소" : language === "ar" ? "المكان" : language === "hu" ? 'Helyszín' : language === "ro" ? 'Locație' : language === "sk" ? 'Miesto' : language === "bg" ? 'Място' : language === "hr" ? 'Mjesto' : language === "sl" ? 'Kraj' : language === "lt" ? 'Vieta' : language === "lv" ? 'Vieta' : language === "no" ? 'Sted' : language === "fi" ? 'Paikka' : language === "da" ? 'Sted' : language === "sv" ? 'Plats' : language === "pl" ? 'Miejsce' : language === "tr" ? 'Konum' : language === "ru" ? 'Место' : 'Location'}</p>
                    <p className="text-gray-600">{selectedRace.location}</p>
                  </div>
                  <div>
                    <p className="font-medium">{language === 'ja' ? 'ラウンド' : language === "zh" ? '分站' : language === "es" ? "Ronda" : language === "fr" ? "Manche" : language === "de" ? "Runde" : language === "it" ? "Round" : language === "pt" ? "Etapa" : language === "nl" ? "Ronde" : language === "ko" ? "라운드" : language === "ar" ? "الجولة" : language === "hu" ? 'Forduló' : language === "ro" ? 'Etapă' : language === "sk" ? 'Kolo' : language === "bg" ? 'Обиколка' : language === "hr" ? 'Krug' : language === "sl" ? 'Krog' : language === "lt" ? 'Ratas' : language === "lv" ? 'Aplis' : language === "no" ? 'Runde' : language === "fi" ? 'Kierros' : language === "da" ? 'Runde' : language === "sv" ? 'Omgång' : language === "pl" ? 'Runda' : language === "tr" ? 'Yarış' : language === "ru" ? 'Этап' : 'Round'}</p>
                    <p className="text-gray-600">{selectedRace.round}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ドライバータブ */}
          {activeTab === 'drivers' && selectedRace && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black">
                {language === 'ja' ? '参加ドライバー' : language === "zh" ? '参赛车手' : language === "es" ? "Pilotos participantes" : language === "fr" ? "Pilotes participants" : language === "de" ? "Teilnehmende Fahrer" : language === "it" ? "Piloti partecipanti" : language === "pt" ? "Pilotos participantes" : language === "nl" ? "Deelnemende coureurs" : language === "ko" ? "참가 드라이버" : language === "ar" ? "السائقون المشاركون" : language === "hu" ? 'Részt vevő versenyzők' : language === "ro" ? 'Piloți participanți' : language === "sk" ? 'Zúčastnení jazdci' : language === "bg" ? 'Участващи пилоти' : language === "hr" ? 'Vozači koji sudjeluju' : language === "sl" ? 'Sodelujoči dirkači' : language === "lt" ? 'Dalyvaujantys lenktynininkai' : language === "lv" ? 'Piloti, kas piedalās' : language === "no" ? 'Deltakende førere' : language === "fi" ? 'Osallistuvat kuljettajat' : language === "da" ? 'Deltagende kørere' : language === "sv" ? 'Deltagande förare' : language === "pl" ? 'Uczestniczący kierowcy' : language === "tr" ? 'Katılan Pilotlar' : language === "ru" ? 'Участвующие пилоты' : 'Participating Drivers'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {drivers.map((driver) => (
                  <div key={driver.driver_number} className="border border-black/10 rounded-lg p-4 bg-white">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                        <span className="font-black text-sm">#{driver.driver_number}</span>
                      </div>
                      <div>
                        <p className="font-black">{driver.full_name}</p>
                        <p className="text-sm text-gray-600">{driver.team_name}</p>
                        {driver.abbreviation && (
                          <p className="text-xs text-gray-500">{driver.abbreviation}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 結果タブ */}
          {activeTab === 'results' && selectedRace && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black">
                {language === 'ja' ? 'レース結果' : language === "zh" ? '比赛结果' : language === "es" ? "Resultados de la carrera" : language === "fr" ? "Résultats de la course" : language === "de" ? "Rennergebnisse" : language === "it" ? "Risultati della gara" : language === "pt" ? "Resultados da corrida" : language === "nl" ? "Raceresultaten" : language === "ko" ? "레이스 결과" : language === "ar" ? "نتائج السباق" : language === "hu" ? 'Futameredmények' : language === "ro" ? 'Rezultatele cursei' : language === "sk" ? 'Výsledky pretekov' : language === "bg" ? 'Резултати от състезанието' : language === "hr" ? 'Rezultati utrke' : language === "sl" ? 'Rezultati dirke' : language === "lt" ? 'Lenktynių rezultatai' : language === "lv" ? 'Sacīkšu rezultāti' : language === "no" ? 'Løpsresultater' : language === "fi" ? 'Kilpailutulokset' : language === "da" ? 'Løbsresultater' : language === "sv" ? 'Loppresultat' : language === "pl" ? 'Wyniki wyścigu' : language === "tr" ? 'Yarış Sonuçları' : language === "ru" ? 'Результаты гонки' : 'Race Results'}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-black/10">
                      <th className="text-start py-3 px-4 font-black text-sm">POS</th>
                      <th className="text-start py-3 px-4 font-black text-sm">
                        {language === 'ja' ? 'ドライバー' : language === "zh" ? '车手' : language === "es" ? "Piloto" : language === "fr" ? "Pilote" : language === "de" ? "Fahrer" : language === "it" ? "Pilota" : language === "pt" ? "Piloto" : language === "nl" ? "Coureur" : language === "ko" ? "드라이버" : language === "ar" ? "السائق" : language === "hu" ? 'Versenyző' : language === "ro" ? 'Pilot' : language === "sk" ? 'Jazdec' : language === "bg" ? 'Пилот' : language === "hr" ? 'Vozač' : language === "sl" ? 'Dirkač' : language === "lt" ? 'Lenktynininkas' : language === "lv" ? 'Pilots' : language === "no" ? 'Fører' : language === "fi" ? 'Kuljettaja' : language === "da" ? 'Kører' : language === "sv" ? 'Förare' : language === "pl" ? 'Kierowca' : language === "tr" ? 'Pilot' : language === "ru" ? 'Пилот' : 'Driver'}
                      </th>
                      <th className="text-start py-3 px-4 font-black text-sm">
                        {language === 'ja' ? 'チーム' : language === "zh" ? '车队' : language === "es" ? "Equipo" : language === "fr" ? "Écurie" : language === "de" ? "Team" : language === "it" ? "Team" : language === "pt" ? "Equipe" : language === "nl" ? "Team" : language === "ko" ? "팀" : language === "ar" ? "الفريق" : language === "hu" ? 'Csapat' : language === "ro" ? 'Echipă' : language === "sk" ? 'Tím' : language === "bg" ? 'Отбор' : language === "hr" ? 'Momčad' : language === "sl" ? 'Ekipa' : language === "lt" ? 'Komanda' : language === "lv" ? 'Komanda' : language === "no" ? 'Team' : language === "fi" ? 'Talli' : language === "da" ? 'Hold' : language === "sv" ? 'Team' : language === "pl" ? 'Zespół' : language === "tr" ? 'Takım' : language === "ru" ? 'Команда' : 'Team'}
                      </th>
                      <th className="text-start py-3 px-4 font-black text-sm">GRID</th>
                      <th className="text-end py-3 px-4 font-black text-sm">PTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results
                      .sort((a, b) => a.position - b.position)
                      .map((result) => (
                        <tr key={result.driver_number} className="border-b border-black/5">
                          <td className="py-3 px-4 font-medium">{result.position}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                              <span className="font-medium">{result.driver_name}</span>
                              <span className="text-xs text-gray-500">#{result.driver_number}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{result.team_name}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{result.grid_position}</td>
                          <td className="py-3 px-4 text-end font-medium">{result.points}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
