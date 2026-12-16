"use client";

import { useEffect } from "react";
import { F1_2026_CALENDAR } from "@/lib/f1-data-constants";
import { getCalendarForYear, getCalendarLinksForYear } from "@/lib/f1-calendar-data";

type ScrapeTab = "schedule" | "races" | "drivers" | "teams";

interface Props {
  language?: string;
  tab: ScrapeTab;
  year: number;
  data: any;
  loading: boolean;
  onLoad: (tab: string, year: number) => void;
}

export default function F1ScrapeTab({ tab, year, data, loading, onLoad, language = "ja" }: Props) {
  useEffect(() => {
    onLoad(tab, year);
  }, [tab, year]);

  const tabClass = "w-full text-sm";
  const thClass = "py-2 px-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider rtl:tracking-normal border-b-2 border-gray-200";
  const tdClass = "py-2 px-3 border-b border-gray-100";

  if (loading) return <div className="text-center py-16 text-gray-400">Loading...</div>;
  if (!data) return <div className="text-center py-16 text-gray-400">No data</div>;

  // Schedule: static data for 2018-2025, F1_2026_CALENDAR for 2026, iCal links for 2027+
  if (tab === "schedule") {
    const historicRows = getCalendarForYear(year);
    const rows = year <= 2025 ? historicRows : year === 2026 ? F1_2026_CALENDAR : null;
    const calLinks = getCalendarLinksForYear(year);

    return (
      <div>
        <h2 className="text-xl font-bold mb-2">{year} Season Schedule</h2>
        <a href={language === "ja" ? "/calendar" : language === "zh" ? "/zh/calendar" : language === "es" ? "/es/calendar" : language === "fr" ? "/fr/calendar" : language === "de" ? "/de/calendar" : language === "it" ? "/it/calendar" : language === "pt" ? "/pt/calendar" : language === "nl" ? "/nl/calendar": language === "ko" ? "/ko/calendar" : language === "ar" ? "/ar/calendar" : language === "hu" ? "/hu/calendar" : language === "ro" ? "/ro/calendar" : language === "sk" ? "/sk/calendar" : language === "bg" ? "/bg/calendar" : language === "hr" ? "/hr/calendar" : language === "sl" ? "/sl/calendar" : language === "lt" ? "/lt/calendar" : language === "lv" ? "/lv/calendar" : language === "no" ? "/no/calendar" : language === "fi" ? "/fi/calendar" : language === "da" ? "/da/calendar" : language === "sv" ? "/sv/calendar" : language === "pl" ? "/pl/calendar" : language === "tr" ? "/tr/calendar" : language === "ru" ? "/ru/calendar" : "/en/calendar"} className="inline-flex items-center gap-1 text-xs font-bold text-blue-500 hover:underline mb-4 block">
          {language === "ja" ? "→ カレンダーページで見る" : language === "zh" ? "→ 在日历页面查看" : language === "es" ? "→ Ver en la página del calendario" : language === "fr" ? "→ Voir sur la page du calendrier" : language === "de" ? "→ Auf der Kalenderseite ansehen" : language === "it" ? "→ Vedi nella pagina del calendario" : language === "pt" ? "→ Ver na página do calendário" : language === "nl" ? "→ Bekijken op kalenderpagina" : language === "ko" ? "→ 캘린더 페이지에서 보기" : language === "ar" ? "عرض في صفحة التقويم ←" : language === "hu" ? "→ Megjelenítés a naptároldalon" : language === "ro" ? "→ Vezi în pagina calendarului" : language === "sk" ? "→ Pozrieť na stránke kalendára" : language === "bg" ? "→ Виж на страницата с календара" : language === "hr" ? "→ Pogledaj na stranici kalendara" : language === "sl" ? "→ Oglej si na strani koledarja" : language === "lt" ? "→ Peržiūrėti kalendoriaus puslapyje" : language === "lv" ? "→ Skatīt kalendāra lapā" : language === "no" ? "→ Vis på kalendersiden" : language === "fi" ? "→ Näytä kalenterisivulla" : language === "da" ? "→ Vis på kalendersiden" : language === "sv" ? "→ Visa på kalendersidan" : language === "pl" ? "→ Zobacz na stronie kalendarza" : language === "tr" ? "→ Takvim sayfasında görüntüle" : language === "ru" ? "→ Открыть страницу календаря" : "→ View in Calendar page"}
        </a>

        {/* Calendar registration panel for seasons with iCal/gcal URL */}
        {calLinks && (
          <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-700">{language === "ja" ? "カレンダーに登録" : language === "zh" ? "添加到日历" : language === "es" ? "Añadir al calendario" : language === "fr" ? "Ajouter au calendrier" : language === "de" ? "Zum Kalender hinzufügen" : language === "it" ? "Aggiungi al calendario" : language === "pt" ? "Adicionar ao calendário" : language === "nl" ? "Aan agenda toevoegen" : language === "ko" ? "캘린더에 추가" : language === "ar" ? "إضافة إلى التقويم" : language === "hu" ? "Hozzáadás a naptárhoz" : language === "ro" ? "Adaugă în calendar" : language === "sk" ? "Pridať do kalendára" : language === "bg" ? "Добави в календара" : language === "hr" ? "Dodaj u kalendar" : language === "sl" ? "Dodaj v koledar" : language === "lt" ? "Pridėti į kalendorių" : language === "lv" ? "Pievienot kalendāram" : language === "no" ? "Legg til i kalenderen" : language === "fi" ? "Lisää kalenteriin" : language === "da" ? "Tilføj til kalender" : language === "sv" ? "Lägg till i kalender" : language === "pl" ? "Dodaj do kalendarza" : language === "tr" ? "Takvime Ekle" : language === "ru" ? "Добавить в календарь" : "Add to Calendar"}</p>
              {calLinks.note && <p className="text-xs text-gray-500 mt-0.5">{calLinks.note}</p>}
            </div>
            <div className="flex gap-2 flex-wrap">
              {calLinks.gcal && (
                <a
                  href={calLinks.gcal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  📅 {language === "ja" ? "Google カレンダー" : language === "zh" ? "Google 日历" : language === "es" ? "Google Calendar" : language === "fr" ? "Google Calendar" : language === "de" ? "Google Kalender" : language === "it" ? "Google Calendar" : language === "pt" ? "Google Calendar" : language === "nl" ? "Google Agenda" : language === "ko" ? "Google 캘린더" : language === "ar" ? "تقويم Google" : language === "hu" ? "Google Naptár" : language === "ro" ? "Google Calendar" : language === "sk" ? "Google Calendar" : language === "bg" ? "Google Calendar" : language === "hr" ? "Google Calendar" : language === "sl" ? "Google Calendar" : language === "lt" ? "Google Calendar" : language === "lv" ? "Google Calendar" : language === "no" ? "Google Kalender" : language === "fi" ? "Google Kalenteri" : language === "da" ? "Google Kalender" : language === "sv" ? "Google Kalender" : language === "pl" ? "Kalendarz Google" : language === "tr" ? "Google Takvim" : language === "ru" ? "Google Календарь" : "Google Calendar"}
                </a>
              )}
              {calLinks.ical && (
                <a
                  href={calLinks.ical}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 text-white text-xs font-semibold rounded-lg hover:bg-gray-900 transition-colors"
                >
                  📆 {language === "ja" ? "iCal / Apple カレンダー" : language === "zh" ? "iCal / Apple 日历" : language === "es" ? "iCal / Calendario de Apple" : language === "fr" ? "iCal / Calendrier Apple" : language === "de" ? "iCal / Apple Kalender" : language === "it" ? "iCal / Calendario Apple" : language === "pt" ? "iCal / Calendário Apple" : language === "nl" ? "iCal / Apple Agenda" : language === "ko" ? "iCal / Apple 캘린더" : language === "ar" ? "iCal / تقويم Apple" : language === "hu" ? "iCal / Apple Naptár" : language === "ro" ? "iCal / Calendar Apple" : language === "sk" ? "iCal / Kalendár Apple" : language === "bg" ? "iCal / Календар на Apple" : language === "hr" ? "iCal / Apple kalendar" : language === "sl" ? "iCal / Apple koledar" : language === "lt" ? "iCal / Apple kalendorius" : language === "lv" ? "iCal / Apple kalendārs" : language === "no" ? "iCal / Apple Kalender" : language === "fi" ? "iCal / Apple Kalenteri" : language === "da" ? "iCal / Apple Kalender" : language === "sv" ? "iCal / Apple Kalender" : language === "pl" ? "iCal / Kalendarz Apple" : language === "tr" ? "iCal / Apple Takvim" : language === "ru" ? "iCal / Apple Календарь" : "iCal / Apple Calendar"}
                </a>
              )}
            </div>
          </div>
        )}

        {rows ? (
          <div className="overflow-x-auto">
            <table className={tabClass}>
              <thead>
                <tr>
                  <th className={thClass}>Round</th>
                  <th className={thClass}>Grand Prix</th>
                  <th className={thClass}>Circuit</th>
                  <th className={thClass}>Dates</th>
                  <th className={thClass}>Sprint</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.round} className={r.cancelled ? "opacity-40" : "hover:bg-gray-50"}>
                    <td className={tdClass + " text-gray-500"}>{r.round}</td>
                    <td className={tdClass + " font-medium"}>{r.country}{r.cancelled ? " ✕" : ""}</td>
                    <td className={tdClass + " text-gray-600"}>{r.circuit}</td>
                    <td className={tdClass}>{r.dates}</td>
                    <td className={tdClass + " text-center"}>{r.hasSprint ? "🏎" : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg mb-2">📅</p>
            <p className="font-medium">{language === "ja" ? `${year}年のカレンダーデータは未登録です` : language === "zh" ? `${year} 年的日历数据尚未登记。` : language === "es" ? `Aún no hay datos de calendario registrados para ${year}.` : language === "fr" ? `Aucune donnée de calendrier n’est encore enregistrée pour ${year}.` : language === "de" ? `Für ${year} sind noch keine Kalenderdaten hinterlegt.` : language === "it" ? `Non sono ancora stati registrati dati di calendario per il ${year}.` : language === "pt" ? `Ainda não há dados de calendário registrados para ${year}.` : language === "nl" ? `Er zijn nog geen kalendergegevens geregistreerd voor ${year}.` : language === "ko" ? `${year}년 캘린더 데이터가 아직 등록되지 않았습니다.` : language === "ar" ? `لم يتم تسجيل بيانات تقويم عام ${year} بعد.` : language === "hu" ? `Nincs naptáradat ${year} évre.` : language === "ro" ? `Nu există date de calendar pentru anul ${year}.` : language === "sk" ? `Pre rok ${year} nie sú k dispozícii údaje kalendára.` : language === "bg" ? `За ${year} г. няма налични данни за календара.` : language === "hr" ? `Za ${year}. nema dostupnih podataka o kalendaru.` : language === "sl" ? `Za leto ${year} ni podatkov o koledarju.` : language === "lt" ? `${year} m. kalendoriaus duomenų nėra.` : language === "lv" ? `${year}. gada kalendāra datu nav.` : language === "no" ? `Ingen kalenderdata for ${year}.` : language === "fi" ? `Ei kalenteritietoja vuodelle ${year}.` : language === "da" ? `Ingen kalenderdata for år ${year}.` : language === "sv" ? `Inga kalenderdata för år ${year}.` : language === "pl" ? `Brak danych kalendarza dla roku ${year}.` : language === "tr" ? `${year} yılı için henüz takvim verisi kaydedilmedi.` : language === "ru" ? `Данные календаря на ${year} год пока не зарегистрированы.` : `No calendar data registered for ${year} yet.`}</p>
            <p className="text-sm mt-1">{language === "ja" ? "公式サイトでiCal URLが公開され次第、lib/f1-calendar-data.ts の F1_CALENDAR_LINKS に追記してください" : language === "zh" ? "官方网站公布 iCal URL 后，请将其添加到 lib/f1-calendar-data.ts 的 F1_CALENDAR_LINKS 中。" : language === "es" ? "Cuando se publique la URL oficial de iCal, añádela a F1_CALENDAR_LINKS en lib/f1-calendar-data.ts." : language === "fr" ? "Lorsque l’URL iCal officielle sera publiée, ajoutez-la à F1_CALENDAR_LINKS dans lib/f1-calendar-data.ts." : language === "de" ? "Sobald die offizielle iCal-URL veröffentlicht ist, fügen Sie sie zu F1_CALENDAR_LINKS in lib/f1-calendar-data.ts hinzu." : language === "it" ? "Quando l’URL iCal ufficiale sarà pubblicato, aggiungilo a F1_CALENDAR_LINKS in lib/f1-calendar-data.ts." : language === "pt" ? "Quando a URL oficial do iCal for publicada, adicione-a a F1_CALENDAR_LINKS em lib/f1-calendar-data.ts." : language === "nl" ? "Zodra de officiële iCal-URL is gepubliceerd, voeg deze toe aan F1_CALENDAR_LINKS in lib/f1-calendar-data.ts." : language === "ko" ? "공식 iCal URL이 공개되면 lib/f1-calendar-data.ts의 F1_CALENDAR_LINKS에 추가해 주세요." : language === "ar" ? "عند نشر رابط iCal الرسمي، يرجى إضافته إلى F1_CALENDAR_LINKS في lib/f1-calendar-data.ts." : language === "hu" ? "Amikor a hivatalos iCal-URL megjelenik, add hozzá a lib/f1-calendar-data.ts fájl F1_CALENDAR_LINKS listájához." : language === "ro" ? "Când apare URL-ul oficial iCal, adaugă-l în lista F1_CALENDAR_LINKS din fișierul lib/f1-calendar-data.ts." : language === "sk" ? "Keď sa objaví oficiálna URL iCal, pridaj ju do zoznamu F1_CALENDAR_LINKS v súbore lib/f1-calendar-data.ts." : language === "bg" ? "Когато се появи официален iCal URL, добави го към списъка F1_CALENDAR_LINKS във файла lib/f1-calendar-data.ts." : language === "hr" ? "Kada se pojavi službeni iCal URL, dodaj ga na popis F1_CALENDAR_LINKS u datoteci lib/f1-calendar-data.ts." : language === "sl" ? "Ko bo na voljo uradni iCal URL, ga dodaj na seznam F1_CALENDAR_LINKS v datoteki lib/f1-calendar-data.ts." : language === "lt" ? "Kai oficialus iCal URL bus prieinamas, pridėk jį į F1_CALENDAR_LINKS sąrašą faile lib/f1-calendar-data.ts." : language === "lv" ? "Kad oficiālais iCal URL būs pieejams, pievieno to F1_CALENDAR_LINKS sarakstam failā lib/f1-calendar-data.ts." : language === "no" ? "Når den offisielle iCal-URL-en publiseres, legg den til i F1_CALENDAR_LINKS-listen i lib/f1-calendar-data.ts." : language === "fi" ? "Kun virallinen iCal-URL julkaistaan, lisää se F1_CALENDAR_LINKS-listaan tiedostossa lib/f1-calendar-data.ts." : language === "da" ? "Når den officielle iCal-URL offentliggøres, skal du tilføje den til F1_CALENDAR_LINKS i lib/f1-calendar-data.ts." : language === "sv" ? "När den officiella iCal-URL:en publiceras, lägg till den i F1_CALENDAR_LINKS i lib/f1-calendar-data.ts." : language === "pl" ? "Gdy oficjalny adres URL iCal zostanie opublikowany, dodaj go do F1_CALENDAR_LINKS w pliku lib/f1-calendar-data.ts." : language === "tr" ? "Resmî iCal URL'si yayımlandığında lib/f1-calendar-data.ts içindeki F1_CALENDAR_LINKS bölümüne ekleyin." : language === "ru" ? "Когда официальный URL iCal будет опубликован, добавьте его в F1_CALENDAR_LINKS в lib/f1-calendar-data.ts." : "Once the official iCal URL is published, add it to F1_CALENDAR_LINKS in lib/f1-calendar-data.ts."}</p>
          </div>
        )}
      </div>
    );
  }

  // Races
  if (tab === "races") {
    const rows: any[] = data.rows ?? [];
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">{year} Race Results</h2>
        <div className="overflow-x-auto">
          <table className={tabClass}>
            <thead>
              <tr>
                <th className={thClass}>Grand Prix</th>
                <th className={thClass}>Date</th>
                <th className={thClass}>Winner</th>
                <th className={thClass}>Team</th>
                <th className={thClass}>Laps</th>
                <th className={thClass}>Time</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className={tdClass + " font-medium"}>{r.grandPrix}</td>
                  <td className={tdClass + " text-gray-500"}>{r.date}</td>
                  <td className={tdClass}>{r.winner}</td>
                  <td className={tdClass + " text-gray-600"}>{r.team}</td>
                  <td className={tdClass + " text-end text-gray-500"}>{r.laps}</td>
                  <td className={tdClass + " text-gray-500"}>{r.time}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No results yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Drivers
  if (tab === "drivers") {
    const rows: any[] = data.rows ?? [];
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">{year} Driver Standings</h2>
        <div className="overflow-x-auto">
          <table className={tabClass}>
            <thead>
              <tr>
                <th className={thClass + " w-12"}>Pos</th>
                <th className={thClass}>Driver</th>
                <th className={thClass}>Nationality</th>
                <th className={thClass}>Team</th>
                <th className={thClass + " text-end"}>Pts</th>
                <th className={thClass + " text-end"}>Wins</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className={tdClass + " text-gray-500"}>{r.position}</td>
                  <td className={tdClass + " font-medium"}>{r.driver}</td>
                  <td className={tdClass + " text-gray-500"}>{r.nationality}</td>
                  <td className={tdClass + " text-gray-600"}>{r.team}</td>
                  <td className={tdClass + " text-end font-bold"}>{r.points}</td>
                  <td className={tdClass + " text-end text-gray-600"}>{r.wins}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No data</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Teams
  if (tab === "teams") {
    const rows: any[] = data.rows ?? [];
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">{year} Constructor Standings</h2>
        <div className="overflow-x-auto">
          <table className={tabClass}>
            <thead>
              <tr>
                <th className={thClass + " w-12"}>Pos</th>
                <th className={thClass}>Team</th>
                <th className={thClass + " text-end"}>Pts</th>
                <th className={thClass + " text-end"}>Wins</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className={tdClass + " text-gray-500"}>{r.position}</td>
                  <td className={tdClass + " font-medium"}>{r.team}</td>
                  <td className={tdClass + " text-end font-bold"}>{r.points}</td>
                  <td className={tdClass + " text-end text-gray-600"}>{r.wins}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={4} className="text-center py-8 text-gray-400">No data</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return null;
}
