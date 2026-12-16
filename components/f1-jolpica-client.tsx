"use client";

import { useState, useEffect } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import { jolpicaApi, type F1OfficialRace, type RaceResult } from "@/lib/jolpica-api";
import OpenF1RoundModal from "@/components/f1-database-round-modal";
import F1ImageExportModal from "@/components/f1-image-export-modal";
import F1ScrapeTab from "@/components/f1-scrape-tab";
import { F1_2026_CALENDAR, TRIGGER_TYPES, F1CalendarRace, TriggerType } from "@/lib/f1-data-constants";

export default function F1JolpicaClient() {
  const { language, t, localize} = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [raceSchedule, setRaceSchedule] = useState<F1OfficialRace[]>([]);
  const [selectedRace, setSelectedRace] = useState<F1OfficialRace | null>(null);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'schedule'|'races'|'drivers'|'teams'|'sns'>('schedule');  const [scrapeData, setScrapeData] = useState<any>(null);  const [scrapeLoading, setScrapeLoading] = useState(false);
  const [selectedSnsRound, setSelectedSnsRound] = useState<number | null>(null);
  const [snsOutput, setSnsOutput] = useState<string | null>(null);
  const [loadingSnsTrigger, setLoadingSnsTrigger] = useState<string | null>(null);
  const [standingsTab, setStandingsTab] = useState<'drivers' | 'constructors'>('drivers');
  const [allDataTab, setAllDataTab] = useState<'qualifying' | 'circuits' | 'drivers' | 'constructors' | 'laps' | 'pitstops'>('qualifying');
  const [raceSessionTab, setRaceSessionTab] = useState<'sprint' | 'qualifying' | 'race'>('race');
  const [apiStatus, setApiStatus] = useState<{ isAvailable: boolean; responseTime?: number; error?: string } | null>(null);
  const [driverStandings, setDriverStandings] = useState<any>(null);
  const [constructorStandings, setConstructorStandings] = useState<any>(null);
  const [standingsLoading, setStandingsLoading] = useState(false);
  
  // 全データ表示用の状態
  const [qualifyingData, setQualifyingData] = useState<any>(null);
  const [circuitsData, setCircuitsData] = useState<any>(null);
  const [driversData, setDriversData] = useState<any>(null);
  const [constructorsData, setConstructorsData] = useState<any>(null);
  const [lapsData, setLapsData] = useState<any>(null);
  // AI取得機能の状態
  const [aiGrandPrix, setAiGrandPrix] = useState('');
  const [aiYear, setAiYear] = useState(new Date().getFullYear());
  const [aiSession, setAiSession] = useState('RACE');
  const [aiFetchType, setAiFetchType] = useState<'schedule' | 'result'>('schedule');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [aiSources, setAiSources] = useState<Array<{ title: string; uri: string }>>([]);
  const [aiError, setAiError] = useState<string | null>(null);
  const [pitstopsData, setPitstopsData] = useState<any>(null);
  const [allDataLoading, setAllDataLoading] = useState(false);
  
  // セッションデータ用の状態
  const [sessionData, setSessionData] = useState<any>(null);
  const [sessionLoading, setSessionLoading] = useState(false);

  // Round modal
  const [modalRace, setModalRace] = useState<F1OfficialRace | null>(null);

  // 日付フォーマット関数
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

  // レース状態を取得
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

  // データ取得
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // 利用可能な年を取得
        const years = await jolpicaApi.getAvailableYears();
        setAvailableYears(years);

        // レーススケジュールを取得
        const data = await jolpicaApi.fetchRaceSchedule(selectedYear);
        setRaceSchedule(data.races);

        // APIステータスを確認
        const status = await jolpicaApi.getApiStatus();
        setApiStatus(status);

        console.log(`Jolpica API Status:`, status);
        console.log(`Fetched ${data.races.length} races for ${selectedYear}`);

      } catch (err) {
        console.error('Error fetching Jolpica data:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedYear]);

  // 年が変更されたときに選択中のレースをリセット
  useEffect(() => {
    setSelectedRace(null);
    setActiveTab('schedule');
  }, [selectedYear]);

  // レースが選択されたときに詳細タブに切り替え
  useEffect(() => {
    if (selectedRace) {
      // details tab removed;
    }
  }, [selectedRace]);

  // シーズンスタンディングスを取得
  const fetchStandings = async () => {
    try {
      setStandingsLoading(true);
      
      // ドライバースタンディングスとコンストラクタースタンディングスを並列取得
      const [driversData, constructorsData] = await Promise.all([
        jolpicaApi.fetchDriverStandings(selectedYear),
        jolpicaApi.fetchConstructorStandings(selectedYear)
      ]);
      
      setDriverStandings(driversData);
      setConstructorStandings(constructorsData);
      
      console.log(`Fetched standings for ${selectedYear}:`, {
        drivers: driversData.data?.MRData?.StandingsTable?.Standings?.length || 0,
        constructors: constructorsData.data?.MRData?.StandingsTable?.Standings?.length || 0
      });
      
    } catch (error) {
      console.error('Error fetching standings:', error);
      // エラー時はnullのまま（UIで表示しない）
    } finally {
      setStandingsLoading(false);
    }
  };


  // AI取得関数
  const fetchAIData = async () => {
    if (!aiGrandPrix.trim()) return;
    setAiLoading(true);
    setAiError(null);
    setAiResult(null);
    setAiSources([]);
    try {
      const res = await fetch('/api/f1-ai-fetch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: aiFetchType, grandPrix: aiGrandPrix, year: aiYear, session: aiSession }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        const detail = typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail || '');
        setAiError([data.error || 'Unknown error', detail].filter(Boolean).join(' - '));
      }
      else {
        setAiResult(data.data);
        setAiSources(Array.isArray(data.sources) ? data.sources : []);
      }
    } catch (e) {
      setAiError(e instanceof Error ? e.message : 'Fetch failed');
    } finally { setAiLoading(false); }
  };

  // 時刻変換ユーティリティ
  const formatSnsSessionTime = (isoStr: string, offsetHours: number) => {
    const d = new Date(isoStr);
    const utcTime = d.getTime();
    
    // 現地時間
    const trackDate = new Date(utcTime + offsetHours * 3600 * 1000);
    // 日本時間 (UTC+9)
    const jpDate = new Date(utcTime + 9 * 3600 * 1000);

    const pad = (n: number) => String(n).padStart(2, '0');
    
    return {
      track: `${pad(trackDate.getUTCMonth() + 1)}/${pad(trackDate.getUTCDate())} ${pad(trackDate.getUTCHours())}:${pad(trackDate.getUTCMinutes())}`,
      japan: `${pad(jpDate.getUTCMonth() + 1)}/${pad(jpDate.getUTCDate())} ${pad(jpDate.getUTCHours())}:${pad(jpDate.getUTCMinutes())}`,
    };
  };

  const handleSnsTrigger = async (race: F1CalendarRace, trigger: TriggerType) => {
    setLoadingSnsTrigger(trigger.id);
    try {
      // すべてのトリガーを /api/f1-sns に統一 (Supabaseキャッシュ経由)
      const res = await fetch('/api/f1-sns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year: 2026,
          round: race.round,
          templateType: (trigger.id as string).replace('_', '-') as any,
          raceName: race.officialName,
        }),
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setSnsOutput(data.textOutput ?? '');
      setSelectedSnsRound(race.round);
    } catch (err) {
      console.error('Error generating SNS post:', err);
      alert(language === 'ja' ? 'データの取得に失敗しました。' : language === "zh" ? '获取数据失败。' : language === "es" ? "Error al obtener los datos de la sesión." : language === "fr" ? "Erreur lors de la récupération des données de la session." : language === "de" ? "Fehler beim Laden der Sessiondaten." : language === "it" ? "Errore durante il caricamento dei dati della sessione." : language === "pt" ? "Erro ao carregar os dados da sessão." : language === "nl" ? "Fout bij het laden van sessiegegevens." : language === "ko" ? "세션 데이터를 불러오지 못했습니다." : language === "ar" ? "تعذّر تحميل بيانات الحصة." : language === "hu" ? 'Nem sikerült lekérni az edzés- és időmérő-adatokat.' : language === "ro" ? 'Nu s-au putut obține datele antrenamentelor și calificărilor.' : language === "sk" ? 'Nepodarilo sa získať údaje z tréningov a kvalifikácie.' : language === "bg" ? 'Неуспешно получаване на данни от тренировките и квалификацията.' : language === "hr" ? 'Dohvaćanje podataka s treninga i kvalifikacija nije uspjelo.' : language === "sl" ? 'Pridobivanje podatkov s treningov in kvalifikacij ni uspelo.' : language === "lt" ? 'Treniruočių ir kvalifikacijos duomenų gauti nepavyko.' : language === "lv" ? 'Neizdevās iegūt treniņu un kvalifikācijas datus.' : language === "no" ? 'Kunne ikke hente trenings- og kvalifiseringsdata.' : language === "fi" ? 'Harjoitus- ja aika-ajotietojen haku epäonnistui.' : language === "da" ? 'Kunne ikke hente sessionsdata.' : language === "sv" ? 'Det gick inte att hämta sessionsdata.' : language === "pl" ? 'Nie udało się pobrać danych sesji.' : language === "tr" ? 'Seans verileri yüklenemedi.' : language === "ru" ? 'Не удалось загрузить данные сессии.' : 'Failed to fetch session data.');
    } finally {
      setLoadingSnsTrigger(null);
    }
  };

    // standings tab removed

  // 全データを取得
  const fetchAllData = async () => {
    try {
      setAllDataLoading(true);
      
      // 並列で全データを取得
      const [
        qualifying,
        circuits,
        drivers,
        constructors
      ] = await Promise.all([
        jolpicaApi.fetchQualifyingResults(selectedYear),
        jolpicaApi.fetchCircuits(),
        jolpicaApi.fetchDrivers(),
        jolpicaApi.fetchConstructors()
      ]);
      
      setQualifyingData(qualifying);
      setCircuitsData(circuits);
      setDriversData(drivers);
      setConstructorsData(constructors);
      
      // ラップタイムとピットストップは選択されたレースがある場合のみ取得
      if (selectedRace) {
        try {
          const [laps, pitstops] = await Promise.all([
            jolpicaApi.fetchLapTimes(selectedYear, selectedRace.round),
            jolpicaApi.fetchPitStops(selectedYear, selectedRace.round)
          ]);
          setLapsData(laps);
          setPitstopsData(pitstops);
        } catch (error) {
          console.log('Lap times and pit stops not available for this race');
        }
      }
      
      console.log(`Fetched all Jolpica data for ${selectedYear}`);
      
    } catch (error) {
      console.error('Error fetching all data:', error);
    } finally {
      setAllDataLoading(false);
    }
  };

  // alldata useEffects removed

  // セッションデータを取得
  const fetchSessionData = async () => {
    if (!selectedRace) return;
    
    try {
      setSessionLoading(true);
      
      const sessionResults = await jolpicaApi.fetchSessionResults(
        selectedYear, 
        selectedRace.round, 
        raceSessionTab
      );
      
      setSessionData(sessionResults);
      
      // デバッグ情報をコンソールに出力
      console.log(`Fetched ${raceSessionTab} data for ${selectedRace.name}:`, sessionResults);
      console.log('Data structure:', JSON.stringify(sessionResults, null, 2));
      
    } catch (error) {
      console.error(`Error fetching ${raceSessionTab} data:`, error);
      setSessionData(null);
    } finally {
      setSessionLoading(false);
    }
  };
  // details useEffects removed

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SiteHeader />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">
              {language === 'ja' ? 'Jolpica APIからデータを読み込み中...' : language === "zh" ? '正在从 Jolpica API 加载数据...' : language === "es" ? "Cargando datos de la API de Jolpica..." : language === "fr" ? "Chargement des données de l’API Jolpica..." : language === "de" ? "Daten der Jolpica-API werden geladen..." : language === "it" ? "Caricamento dei dati dell’API Jolpica..." : language === "pt" ? "Carregando dados da API Jolpica..." : language === "nl" ? "Gegevens van de Jolpica-API laden..." : language === "ko" ? "Jolpica API에서 데이터를 불러오는 중..." : language === "ar" ? "جارٍ تحميل البيانات من Jolpica API..." : language === "hu" ? 'Adatok betöltése a Jolpica API-ból...' : language === "ro" ? 'Se încarcă datele din API-ul Jolpica...' : language === "sk" ? 'Načítavajú sa údaje z API Jolpica...' : language === "bg" ? 'Зареждане на данни от API на Jolpica...' : language === "hr" ? 'Učitavanje podataka iz Jolpica API-ja...' : language === "sl" ? 'Nalaganje podatkov iz Jolpica API...' : language === "lt" ? 'Įkeliami duomenys iš Jolpica API...' : language === "lv" ? 'Tiek ielādēti dati no Jolpica API...' : language === "no" ? 'Laster data fra Jolpica-API-et...' : language === "fi" ? 'Ladataan tietoja Jolpica-API:sta...' : language === "da" ? 'Indlæser data fra Jolpica-API\'et...' : language === "sv" ? 'Laddar data från Jolpica-API:t...' : language === "pl" ? 'Ładowanie danych z API Jolpica...' : language === "tr" ? 'Jolpica API verileri yükleniyor...' : language === "ru" ? 'Загрузка данных из API Jolpica...' : 'Loading data from Jolpica API...'}
            </p>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SiteHeader />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-red-800 font-bold text-lg mb-2">
              {language === 'ja' ? 'データ取得エラー' : language === "zh" ? '数据获取错误' : language === "es" ? "Error al obtener los datos" : language === "fr" ? "Erreur lors de la récupération des données" : language === "de" ? "Fehler beim Laden der Daten" : language === "it" ? "Errore durante il caricamento dei dati" : language === "pt" ? "Erro ao carregar os dados" : language === "nl" ? "Fout bij het laden van gegevens" : language === "ko" ? "데이터를 불러오는 중 오류가 발생했습니다" : language === "ar" ? "حدث خطأ أثناء تحميل البيانات" : language === "hu" ? 'Hiba az adatok lekérésekor' : language === "ro" ? 'Eroare la obținerea datelor' : language === "sk" ? 'Chyba pri získavaní údajov' : language === "bg" ? 'Грешка при получаване на данни' : language === "hr" ? 'Pogreška pri dohvaćanju podataka' : language === "sl" ? 'Napaka pri pridobivanju podatkov' : language === "lt" ? 'Klaida gaunant duomenis' : language === "lv" ? 'Kļūda, iegūstot datus' : language === "no" ? 'Feil ved henting av data' : language === "fi" ? 'Virhe tietojen haussa' : language === "da" ? 'Fejl ved hentning af data' : language === "sv" ? 'Fel vid hämtning av data' : language === "pl" ? 'Błąd pobierania danych' : language === "tr" ? 'Veri Yükleme Hatası' : language === "ru" ? 'Ошибка загрузки данных' : 'Data Fetch Error'}
            </h2>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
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
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* 年選択 */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {language === 'ja' ? 'シーズン選択:' : language === "zh" ? '选择赛季：' : language === "es" ? "Seleccionar temporada:" : language === "fr" ? "Sélectionner la saison :" : language === "de" ? "Saison auswählen:" : language === "it" ? "Seleziona la stagione:" : language === "pt" ? "Selecione a temporada:" : language === "nl" ? "Selecteer seizoen:" : language === "ko" ? "시즌 선택:" : language === "ar" ? "اختر الموسم:" : language === "hu" ? 'Válassz szezont:' : language === "ro" ? 'Alege sezonul:' : language === "sk" ? 'Vyber sezónu:' : language === "bg" ? 'Избери сезон:' : language === "hr" ? 'Odaberi sezonu:' : language === "sl" ? 'Izberi sezono:' : language === "lt" ? 'Pasirink sezoną:' : language === "lv" ? 'Izvēlies sezonu:' : language === "no" ? 'Velg sesong:' : language === "fi" ? 'Valitse kausi:' : language === "da" ? 'Vælg sæson:' : language === "sv" ? 'Välj säsong:' : language === "pl" ? 'Wybierz sezon:' : language === "tr" ? 'Sezon Seçin:' : language === "ru" ? 'Выберите сезон:' : 'Select Season:'}
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="block w-full md:w-48 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
          >
            {availableYears.map(year => (
              <option key={year} value={year}>
                {year} {language === 'ja' ? '年' : language === "zh" ? '赛季' : language === "es" ? "Temporada" : language === "fr" ? "Saison" : language === "de" ? "Saison" : language === "it" ? "Stagione" : language === "pt" ? "Temporada" : language === "nl" ? "Seizoen" : language === "ko" ? "시즌" : language === "ar" ? "الموسم" : language === "hu" ? 'Szezon' : language === "ro" ? 'Sezon' : language === "sk" ? 'Sezóna' : language === "bg" ? 'Сезон' : language === "hr" ? 'Sezona' : language === "sl" ? 'Sezona' : language === "lt" ? 'Sezonas' : language === "lv" ? 'Sezona' : language === "no" ? 'Sesong' : language === "fi" ? 'Kausi' : language === "da" ? 'Sæson' : language === "sv" ? 'Säsong' : language === "pl" ? 'Sezon' : language === "tr" ? 'Sezon' : language === "ru" ? 'Сезон' : 'Season'}
              </option>
            ))}
          </select>
        </div>

        {/* タブナビゲーション - Schedule / Races / Drivers / Teams / SNS Post */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8 rtl:space-x-reverse overflow-x-auto">
            {([
              { id: 'schedule', en: 'Schedule', ja: 'スケジュール', zh: '赛程', es: 'Calendario', fr: "Calendrier", de: "Kalender", it: "Calendario", pt: "Calendário", nl: "Kalender", ko: "일정", ar: "الجدول", ru: "Расписание", tr: "Takvim", pl: "Harmonogram", sv: "Schema", da: "Tidsplan", fi: "Aikataulu", no: "Tidsplan", hu: "Menetrend", ro: "Program", sk: "Program", bg: "Програма", hr: "Raspored", sl: "Urnik", lt: "Tvarkaraštis", lv: "Grafiks" },
              { id: 'races',    en: 'Races',    ja: 'レース結果', zh: '比赛结果', es: 'Resultados', fr: "Résultats", de: "Ergebnisse", it: "Risultati", pt: "Resultados", nl: "Resultaten", ko: "레이스 결과", ar: "نتائج السباق", ru: "Результаты гонок", tr: "Yarış Sonuçları", pl: "Wyniki wyścigów", sv: "Loppresultat", da: "Løbsresultater", fi: "Kilpailutulokset", no: "Løpsresultater", hu: "Futameredmények", ro: "Rezultatele cursei", sk: "Výsledky pretekov", bg: "Резултати от състезанието", hr: "Rezultati utrke", sl: "Rezultati dirke", lt: "Lenktynių rezultatai", lv: "Sacīkšu rezultāti" },
              { id: 'drivers',  en: 'Drivers',  ja: 'ドライバー', zh: '车手', es: 'Pilotos', fr: "Pilotes", de: "Fahrer", it: "Pilota", pt: "Piloto", nl: "Coureur", ko: "드라이버", ar: "السائق", ru: "Пилоты", tr: "Pilotlar", pl: "Kierowcy", sv: "Förare", da: "Kører", fi: "Kuljettajat", no: "Førere", hu: "Versenyzők", ro: "Piloți", sk: "Jazdci", bg: "Пилоти", hr: "Vozači", sl: "Dirkači", lt: "Lenktynininkai", lv: "Piloti" },
              { id: 'teams',    en: 'Teams',    ja: 'チーム', zh: '车队', es: 'Equipos', fr: "Écuries", de: "Teams", it: "Team", pt: "Equipe", nl: "Team", ko: "팀", ar: "الفريق", ru: "Команды", tr: "Takımlar", pl: "Zespoły", sv: "Team", da: "Hold", fi: "Tallit", no: "Team", hu: "Csapatok", ro: "Echipe", sk: "Tímy", bg: "Отбори", hr: "Momčadi", sl: "Ekipe", lt: "Komandos", lv: "Komandas" },
              { id: 'sns',      en: 'SNS Post', ja: 'SNS投稿', zh: 'SNS 帖文', es: 'Publicación SNS', fr: "Publication sur les réseaux sociaux", de: "Social-Media-Beitrag", it: "Post sui social media", pt: "Post nas redes sociais", nl: "Post op sociale media", ko: "SNS 게시물", ar: "منشورات SNS", ru: "Публикация в соцсетях", tr: "Sosyal Medya Gönderisi", pl: "Post w mediach społecznościowych", sv: "Inlägg i sociala medier", da: "Opslag på sociale medier", fi: "Sosiaalisen median julkaisu", no: "Innlegg i sosiale medier", hu: "Közösségimédia-bejegyzés", ro: "Postare pe rețelele sociale", sk: "Príspevok na sociálne siete", bg: "Публикация в социалните мрежи", hr: "Objava na društvenim mrežama", sl: "Objava na družbenih omrežjih", lt: "Įrašas socialiniuose tinkluose", lv: "Ieraksts sociālajos tīklos" },
            ] as { id: 'schedule'|'races'|'drivers'|'teams'|'sns'; en: string; ja: string; zh: string; es: string; fr: string; de: string; it: string; pt: string; nl: string; ko: string; ar: string; ru: string; tr: string; pl: string; sv: string; da: string; fi: string; no: string; hu: string; ro: string; sk: string; bg: string; hr: string; sl: string; lt: string; lv: string }[]).map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id as any); setSelectedRace(null); setScrapeData(null); }}
                className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {language === 'ja' ? tab.ja : language === 'zh' ? tab.zh : language === 'es' ? tab.es : language === 'fr' ? tab.fr : language === 'de' ? tab.de : language === 'it' ? tab.it : language === 'pt' ? tab.pt : language === "nl" ? tab.nl : language === "ko" ? tab.ko : language === "ar" ? tab.ar : language === "hu" ? tab.hu : language === "ro" ? tab.ro : language === "sk" ? tab.sk : language === "bg" ? tab.bg : language === "hr" ? tab.hr : language === "sl" ? tab.sl : language === "lt" ? tab.lt : language === "lv" ? tab.lv : language === "no" ? tab.no : language === "fi" ? tab.fi : language === "da" ? tab.da : language === "sv" ? tab.sv : language === "pl" ? tab.pl : language === "tr" ? tab.tr : language === "ru" ? tab.ru : tab.en}
              </button>
            ))}
          </nav>
        </div>

        {/* Schedule / Races / Drivers / Teams - /api/f1-scrape から取得 */}
        {(['schedule','races','drivers','teams'] as const).includes(activeTab as any) && (
          <F1ScrapeTab
            language={language}
            tab={activeTab as 'schedule'|'races'|'drivers'|'teams'}
            year={selectedYear}
            data={scrapeData}
            loading={scrapeLoading}
            onLoad={async (tab: string, year: number) => {
              setScrapeLoading(true);
              setScrapeData(null);
              try {
                const res = await fetch(`/api/f1-scrape?page=${tab}&year=${year}`);
                const json = await res.json();
                setScrapeData(json);
              } catch { setScrapeData(null); }
              finally { setScrapeLoading(false); }
            }}
          />
        )}

        {activeTab === 'sns' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h2 className="text-2xl font-black text-gray-900">
                {language === 'ja' ? 'インスタ投稿定型文出力' : language === "zh" ? 'Instagram 帖文模板生成' : language === "es" ? "Automatizador de publicaciones de F1 en redes sociales" : language === "fr" ? "Automatisation des publications F1 sur les réseaux sociaux" : language === "de" ? "Automatisierung von F1-Posts in sozialen Netzwerken" : language === "it" ? "Automazione dei post F1 sui social network" : language === "pt" ? "Automação de posts de F1 nas redes sociais" : language === "nl" ? "Automatisering van F1-posts op sociale media" : language === "ko" ? "F1 SNS 게시물 자동화" : language === "ar" ? "أتمتة منشورات F1 على SNS" : language === "hu" ? 'F1 közösségimédia-bejegyzések automatizálása' : language === "ro" ? 'Automatizarea postărilor F1 pe rețelele sociale' : language === "sk" ? 'Automatizácia príspevkov F1 na sociálnych sieťach' : language === "bg" ? 'Автоматизация на публикации за F1 в социалните мрежи' : language === "hr" ? 'Automatizacija objava o F1 na društvenim mrežama' : language === "sl" ? 'Avtomatizacija objav o F1 na družbenih omrežjih' : language === "lt" ? 'F1 įrašų socialiniuose tinkluose automatizavimas' : language === "lv" ? 'F1 ierakstu automatizācija sociālajos tīklos' : language === "no" ? 'Automatisering av F1-innlegg i sosiale medier' : language === "fi" ? 'F1-julkaisujen automatisointi sosiaalisessa mediassa' : language === "da" ? 'Automatisering af F1-opslag på sociale medier' : language === "sv" ? 'Automatisering av F1-inlägg i sociala medier' : language === "pl" ? 'Automatyzacja postów F1 w mediach społecznościowych' : language === "tr" ? 'F1 Sosyal Medya Gönderi Otomasyonu' : language === "ru" ? 'Автоматизация публикаций F1 в соцсетях' : 'F1 SNS Post Automator'}
              </h2>
              <span className="text-xs text-gray-400 font-mono">Powered by F1 Official Scraper</span>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden divide-y divide-gray-100">
              {F1_2026_CALENDAR.map((race) => (
                <div key={race.round}>
                  <button
                    onClick={() =>
                      !race.cancelled && setSelectedSnsRound(selectedSnsRound === race.round ? null : race.round)
                    }
                    className={`w-full flex items-center justify-between px-5 py-4 transition-colors text-start ${
                      race.cancelled
                        ? "cursor-not-allowed opacity-40 bg-gray-50/50"
                        : selectedSnsRound === race.round
                        ? "bg-gray-50 font-bold"
                        : "hover:bg-gray-50/60"
                    }`}
                  >
                    <span className="text-[15px] tracking-wide rtl:tracking-normal text-gray-900">
                      <span className="text-gray-400 font-light tabular-nums">
                        Round {String(race.round).padStart(2, "0")}
                      </span>
                      <span className={`ms-3 ${race.cancelled ? "line-through text-gray-400" : "text-gray-900"}`}>
                        {race.country}
                      </span>
                      {race.cancelled && (
                        <span className="ms-2 text-xs text-red-500 font-normal">{language === "ja" ? "中止 (Cancelled)" : language === "zh" ? "已取消 (Cancelled)" : language === "es" ? "Cancelado" : language === "fr" ? "Annulée" : language === "de" ? "Abgesagt" : language === "it" ? "Annullata" : language === "pt" ? "Cancelada" : language === "nl" ? "Geannuleerd" : language === "ko" ? "취소됨" : language === "ar" ? "ملغي" : language === "hu" ? "Törölve" : language === "ro" ? "Anulat" : language === "sk" ? "Zrušené" : language === "bg" ? "Отменено" : language === "hr" ? "Otkazano" : language === "sl" ? "Preklicano" : language === "lt" ? "Atšaukta" : language === "lv" ? "Atcelts" : language === "no" ? "Avlyst" : language === "fi" ? "Peruttu" : language === "da" ? "Aflyst" : language === "sv" ? "Inställd" : language === "pl" ? "Anulowano" : language === "tr" ? "İptal Edildi" : language === "ru" ? "Отменено" : "Cancelled"}</span>
                      )}
                    </span>
                    {!race.cancelled && (
                      <span className="text-gray-400 text-xs">
                        {selectedSnsRound === race.round ? "▲" : "▼"}
                      </span>
                    )}
                  </button>
                    {selectedSnsRound === race.round && (
                      <div
                        className="overflow-hidden bg-gray-50/30 px-5 py-3 border-t border-gray-100"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 py-2">
                          {TRIGGER_TYPES.map((trigger) => {
                            const isSprintTrigger = trigger.sprintOnly;
                            const isDisabled = isSprintTrigger && !race.hasSprint;
                            const isLoading = loadingSnsTrigger === trigger.id;

                            return (
                              <button
                                key={trigger.id}
                                onClick={() => !isDisabled && handleSnsTrigger(race, trigger)}
                                disabled={isDisabled || isLoading}
                                className={`text-start px-4 py-2.5 rounded-lg border text-xs font-semibold transition-all ${
                                  isDisabled
                                    ? "text-gray-300 border-gray-100 bg-gray-50 cursor-not-allowed"
                                    : isLoading
                                    ? "bg-gray-100 border-gray-300 text-gray-500"
                                    : "bg-white border-gray-200 text-gray-800 hover:bg-gray-50 active:bg-gray-100 hover:border-gray-300"
                                }`}
                              >
                                <span className="flex items-center justify-between">
                                  <span>{trigger.label}</span>
                                  {isLoading && (
                                    <span className="w-3.5 h-3.5 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin inline-block" />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
      {snsOutput && (
        <F1ImageExportModal
          output={snsOutput}
          onClose={() => setSnsOutput(null)}
        />
      )}
      {modalRace && (
        <OpenF1RoundModal
          year={selectedYear}
          round={modalRace.round}
          raceName={modalRace.name}
          onClose={() => setModalRace(null)}
        />
      )}
    </div>
  );
}
