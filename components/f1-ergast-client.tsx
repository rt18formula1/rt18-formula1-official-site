"use client";

import { useState, useEffect } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import { ergastApi, type Race, type Driver, type Result } from "@/lib/ergast-api";

export default function F1ErgastClient() {
  const { language, t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [raceSchedule, setRaceSchedule] = useState<Race[]>([]);
  const [selectedRace, setSelectedRace] = useState<Race | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'schedule' | 'race' | 'drivers' | 'results'>('schedule');

  // 利用可能な年を取得
  useEffect(() => {
    const fetchAvailableYears = async () => {
      try {
        const currentYear = new Date().getFullYear();
        const years = [];
        // 1950年から現在までの年を生成
        for (let year = currentYear; year >= 1950; year--) {
          years.push(year);
        }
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
        console.log('Fetching race schedule for year:', selectedYear);
        const schedule = await ergastApi.getRaceSchedule(selectedYear);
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

  // 選択されたレースの結果を取得
  useEffect(() => {
    if (selectedRace) {
      const fetchRaceResults = async () => {
        try {
          setLoading(true);
          setError(null);
          console.log('Fetching race results for:', selectedRace.raceName);
          
          const raceResults = await ergastApi.getRaceResults(selectedYear, parseInt(selectedRace.round));
          console.log('Results received:', raceResults.length);
          
          setResults(raceResults);
        } catch (err) {
          console.error('Error fetching race results:', err);
          const errorMessage = err instanceof Error ? err.message : 'Unknown error';
          setError(`${language === 'ja' ? 'レース結果の取得に失敗しました: ' : language === "zh" ? '获取比赛结果失败：' : language === "es" ? "Error al obtener los resultados de la carrera: " : language === "fr" ? "Erreur lors de la récupération des résultats de la course : " : language === "de" ? "Fehler beim Laden der Rennergebnisse: " : language === "it" ? "Errore durante il caricamento dei risultati della gara: " : language === "pt" ? "Erro ao carregar os resultados da corrida: " : language === "nl" ? "Fout bij het laden van racersultaten: " : language === "ko" ? "레이스 결과를 불러오지 못했습니다: " : language === "ar" ? "فشل تحميل نتائج السباق: " : language === "hu" ? 'Nem sikerült lekérni a futameredményeket: ' : language === "ro" ? 'Nu s-au putut obține rezultatele cursei: ' : language === "sk" ? 'Nepodarilo sa získať výsledky pretekov: ' : language === "bg" ? 'Неуспешно получаване на резултатите от състезанието: ' : language === "hr" ? 'Dohvaćanje rezultata utrke nije uspjelo: ' : language === "sl" ? 'Pridobivanje rezultatov dirke ni uspelo: ' : language === "lt" ? 'Lenktynių rezultatų gauti nepavyko: ' : language === "lv" ? 'Neizdevās iegūt sacīkšu rezultātus: ' : language === "no" ? 'Kunne ikke hente løpsresultater: ' : language === "fi" ? 'Kilpailutulosten haku epäonnistui: ' : language === "da" ? 'Kunne ikke hente løbsresultaterne: ' : language === "sv" ? 'Det gick inte att hämta loppresultaten: ' : language === "pl" ? 'Nie udało się pobrać wyników wyścigu: ' : language === "tr" ? 'Yarış sonuçları yüklenemedi: ' : language === "ru" ? 'Не удалось загрузить результаты гонки: ' : 'Failed to fetch race results: '}${errorMessage}`);
        } finally {
          setLoading(false);
        }
      };

      fetchRaceResults();
    }
  }, [selectedRace, selectedYear, language]);

  const handleRaceSelect = (race: Race) => {
    setSelectedRace(race);
    setActiveTab('race');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ja' ? 'ja-JP' : language === "zh" ? 'zh-CN' : language === "es" ? "es-ES" : language === "fr" ? "fr-FR" : language === "de" ? "de-DE" : language === "it" ? "it-IT" : language === "pt" ? "pt-BR" : language === "nl" ? "nl-NL" : language === "ko" ? "ko-KR" : language === "ar" ? "ar-EG" : language === "hu" ? 'hu-HU' : language === "ro" ? 'ro-RO' : language === "sk" ? 'sk-SK' : language === "bg" ? 'bg-BG' : language === "hr" ? 'hr-HR' : language === "sl" ? 'sl-SI' : language === "lt" ? 'lt-LT' : language === "lv" ? 'lv-LV' : language === "no" ? 'nb-NO' : language === "fi" ? 'fi-FI' : language === "da" ? 'da-DK' : language === "sv" ? 'sv-SE' : language === "pl" ? 'pl-PL' : language === "tr" ? 'tr-TR' : language === "ru" ? 'ru-RU' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (time: any) => {
    if (!time) return '-';
    if (time.time) return time.time;
    if (time.millis) return `${(parseFloat(time.millis) / 1000).toFixed(3)}s`;
    return '-';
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
                ? 'フォールバックデータを表示しています。Ergast APIに接続できませんでした。' : language === "zh" ? '正在显示备用数据，无法连接 Ergast API。'
                : language === "es" ? "Mostrando datos alternativos. No se pudo conectar con la API de Ergast." : language === "fr" ? "Affichage de données de secours. Impossible de se connecter à l’API Ergast." : language === "de" ? "Es werden Ersatzdaten angezeigt. Keine Verbindung zur Ergast-API möglich." : language === "it" ? "Vengono mostrati dati di riserva. Impossibile connettersi all’API Ergast." : language === "pt" ? "São exibidos dados de reserva. Não foi possível conectar à API Ergast." : language === "nl" ? "Reservagegevens worden getoond. Verbinden met de Ergast-API is mislukt." : language === "ko" ? "대체 데이터를 표시하고 있습니다. Ergast API에 연결하지 못했습니다." : language === "ar" ? "يتم عرض بيانات بديلة. تعذّر الاتصال بواجهة Ergast API." : language === "hu" ? 'Tartalék adatok jelennek meg. Nem sikerült csatlakozni az Ergast API-hoz.' : language === "ro" ? 'Sunt afișate date de rezervă. Nu s-a putut realiza conexiunea la API-ul Ergast.' : language === "sk" ? 'Zobrazujú sa záložné údaje. Nepodarilo sa pripojiť k API Ergast.' : language === "bg" ? 'Показват се резервни данни. Неуспешно свързване с API на Ergast.' : language === "hr" ? 'Prikazuju se pričuvni podaci. Povezivanje s Ergast API-jem nije uspjelo.' : language === "sl" ? 'Prikazani so rezervni podatki. Povezava z Ergast API ni uspela.' : language === "lt" ? 'Rodomi atsarginiai duomenys. Nepavyko prisijungti prie Ergast API.' : language === "lv" ? 'Tiek rādīti rezerves dati. Neizdevās izveidot savienojumu ar Ergast API.' : language === "no" ? 'Reservedata vises. Kunne ikke koble til Ergast-API-et.' : language === "fi" ? 'Varatiedot näytetään. Yhteyttä Ergast-API:in ei voitu muodostaa.' : language === "da" ? 'Reservedata vises. Kunne ikke oprette forbindelse til Ergast-API\'et.' : language === "sv" ? 'Reservdata visas. Det gick inte att ansluta till Ergast-API:t.' : language === "pl" ? 'Wyświetlane są dane zastępcze. Nie udało się połączyć z API Ergast.' : language === "tr" ? 'Yedek veriler görüntüleniyor. Ergast API\'ye bağlanılamadı.' : language === "ru" ? 'Отображаются резервные данные. Не удалось подключиться к API Ergast.' : 'Displaying fallback data. Could not connect to Ergast API.'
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
                ? 'Formula 1の歴史的データ、ドライバー情報、レース結果（Ergast API）' : language === "zh" ? 'Formula 1 历史数据、车手信息与比赛结果（Ergast API）'
                : language === "es" ? "Datos históricos de Fórmula 1, información de pilotos y resultados de carreras (API de Ergast)" : language === "fr" ? "Données historiques de Formule 1, informations sur les pilotes et résultats de course (API Ergast)" : language === "de" ? "Historische Formel-1-Daten, Fahrerinformationen und Rennergebnisse (Ergast-API)" : language === "it" ? "Dati storici di Formula 1, informazioni sui piloti e risultati delle gare (API Ergast)" : language === "pt" ? "Dados históricos de Fórmula 1, informações sobre pilotos e resultados de corridas (API Ergast)" : language === "nl" ? "Historische Formule 1-gegevens, coureursinformatie en racersultaten (Ergast-API)" : language === "ko" ? "과거 포뮬러 1 데이터, 드라이버 정보, 레이스 결과 (Ergast API)" : language === "ar" ? "بيانات الفورمولا 1 التاريخية ومعلومات السائقين ونتائج السباقات (Ergast API)" : language === "hu" ? 'Történelmi Forma–1-adatok, versenyzői adatok és futameredmények (Ergast API)' : language === "ro" ? 'Date istorice Formula 1, date despre piloți și rezultate ale curselor (API Ergast)' : language === "sk" ? 'Historické údaje Formuly 1, údaje o jazdcoch a výsledky pretekov (API Ergast)' : language === "bg" ? 'Исторически данни за Формула 1, данни за пилоти и резултати от състезания (API на Ergast)' : language === "hr" ? 'Povijesni podaci o Formuli 1, podaci o vozačima i rezultati utrka (Ergast API)' : language === "sl" ? 'Zgodovinski podatki o Formuli 1, podatki o dirkačih in rezultati dirk (Ergast API)' : language === "lt" ? 'Istoriniai Formulės 1 duomenys, lenktynininkų informacija ir lenktynių rezultatai (Ergast API)' : language === "lv" ? 'Vēsturiskie Formulas 1 dati, informācija par pilotiem un sacīkšu rezultāti (Ergast API)' : language === "no" ? 'Historiske Formel 1-data, førerdata og løpsresultater (Ergast-API)' : language === "fi" ? 'Historialliset Formula 1 -tiedot, kuljettajatiedot ja kilpailutulokset (Ergast-API)' : language === "da" ? 'Historiske Formel 1-data, køreroplysninger og løbsresultater (Ergast-API)' : language === "sv" ? 'Historiska Formel 1-data, förarinformation och loppresultat (Ergast-API)' : language === "pl" ? 'Historyczne dane Formuły 1, informacje o kierowcach i wyniki wyścigów (API Ergast)' : language === "tr" ? 'Tarihî Formula 1 verileri, pilot bilgileri ve yarış sonuçları (Ergast API)' : language === "ru" ? 'Исторические данные Формулы-1, информация о пилотах и результаты гонок (API Ergast)' : 'Historical Formula 1 data, driver information, and race results (Ergast API)'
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
                {raceSchedule.map((race) => (
                  <div
                    key={`${race.season}-${race.round}`}
                    onClick={() => handleRaceSelect(race)}
                    className="border border-black/10 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <h3 className="font-black text-lg mb-1">{race.raceName}</h3>
                        <p className="text-gray-600 text-sm">
                          {race.Circuit.circuitName}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          {race.Circuit.Location.locality} • {race.Circuit.Location.country}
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
                <h2 className="text-2xl font-black mb-2">{selectedRace.raceName}</h2>
                <p className="text-gray-600">
                  {selectedRace.Circuit.circuitName}
                </p>
                <p className="text-gray-500 text-sm">
                  {selectedRace.Circuit.Location.locality} • {selectedRace.Circuit.Location.country}
                </p>
                <p className="text-gray-500 text-sm">
                  Round {selectedRace.round} • {formatDate(selectedRace.date)}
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
                    <p className="text-gray-600">{selectedRace.Circuit.circuitName}</p>
                  </div>
                  <div>
                    <p className="font-medium">{language === 'ja' ? '場所' : language === "zh" ? '地点' : language === "es" ? "Lugar" : language === "fr" ? "Lieu" : language === "de" ? "Ort" : language === "it" ? "Luogo" : language === "pt" ? "Local" : language === "nl" ? "Locatie" : language === "ko" ? "장소" : language === "ar" ? "المكان" : language === "hu" ? 'Helyszín' : language === "ro" ? 'Locație' : language === "sk" ? 'Miesto' : language === "bg" ? 'Място' : language === "hr" ? 'Mjesto' : language === "sl" ? 'Kraj' : language === "lt" ? 'Vieta' : language === "lv" ? 'Vieta' : language === "no" ? 'Sted' : language === "fi" ? 'Paikka' : language === "da" ? 'Sted' : language === "sv" ? 'Plats' : language === "pl" ? 'Miejsce' : language === "tr" ? 'Konum' : language === "ru" ? 'Место' : 'Location'}</p>
                    <p className="text-gray-600">{selectedRace.Circuit.Location.locality}</p>
                  </div>
                  <div>
                    <p className="font-medium">{language === 'ja' ? '国' : language === "zh" ? '国家' : language === "es" ? "País" : language === "fr" ? "Pays" : language === "de" ? "Land" : language === "it" ? "Paese" : language === "pt" ? "País" : language === "nl" ? "Land" : language === "ko" ? "국가" : language === "ar" ? "الدولة" : language === "hu" ? 'Ország' : language === "ro" ? 'Țară' : language === "sk" ? 'Krajina' : language === "bg" ? 'Държава' : language === "hr" ? 'Država' : language === "sl" ? 'Država' : language === "lt" ? 'Šalis' : language === "lv" ? 'Valsts' : language === "no" ? 'Land' : language === "fi" ? 'Maa' : language === "da" ? 'Land' : language === "sv" ? 'Land' : language === "pl" ? 'Kraj' : language === "tr" ? 'Ülke' : language === "ru" ? 'Страна' : 'Country'}</p>
                    <p className="text-gray-600">{selectedRace.Circuit.Location.country}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 結果タブ */}
          {activeTab === 'results' && selectedRace && results.length > 0 && (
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
                      <th className="text-end py-3 px-4 font-black text-sm">TIME</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results
                      .sort((a, b) => parseInt(a.position) - parseInt(b.position))
                      .map((result) => (
                        <tr key={`${result.Driver.driverId}-${result.position}`} className="border-b border-black/5">
                          <td className="py-3 px-4 font-medium">{result.position}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                              <span className="font-medium">
                                {result.Driver.givenName} {result.Driver.familyName}
                              </span>
                              <span className="text-xs text-gray-500">#{result.Driver.permanentNumber}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{result.Constructor.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{result.grid}</td>
                          <td className="py-3 px-4 text-end font-medium">{result.points}</td>
                          <td className="py-3 px-4 text-end text-sm text-gray-600">{formatTime(result.time)}</td>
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
