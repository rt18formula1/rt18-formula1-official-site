import { getEvents } from "@/lib/supabase-queries";
import { fetchGoogleEvents } from "@/lib/calendar-service";
import Link from "next/link";
import CalendarPageClient from "@/components/calendar-page-client";
import type { Language } from "@/lib/i18n";

export async function CalendarWithLanguage({ language }: { language: Language }) {
  const [manualEvents, googleEvents] = await Promise.all([
    getEvents(),
    fetchGoogleEvents()
  ]);

  const allEvents = [...manualEvents, ...googleEvents].sort((a, b) => 
    new Date(a.start_time).getTime() - new Date(b.start_time).getTime()
  );

  return (
    <div>
      <CalendarPageClient initialEvents={allEvents} />
      <div className="max-w-6xl mx-auto px-4 pb-8 text-end">
        <Link href={`${language === "ja" ? "" : `/${language}`}/f1-database?tab=schedule`} className="text-xs font-bold text-blue-500 hover:underline">
          {language === "ja" ? "→ F1 DB で詳細スケジュールを見る" : language === "zh" ? "→ 在 F1 DB 查看详细赛程" : language === "es" ? "→ Ver el calendario detallado en F1 DB" : language === "fr" ? "→ Voir le calendrier détaillé dans F1 DB" : language === "de" ? "→ Detaillierten Kalender in der F1 DB ansehen" : language === "it" ? "→ Vedi il calendario dettagliato nel database F1" : language === "pt" ? "→ Ver o calendário detalhado no banco de dados F1" : language === "nl" ? "→ Bekijk de gedetailleerde kalender in de F1-database" : language === "ko" ? "→ F1 DB에서 상세 일정 보기" : language === "ar" ? "عرض الجدول التفصيلي في F1 DB ←" : language === "hu" ? "→ Nézd meg a részletes menetrendet az F1-adatbázisban" : language === "ro" ? "→ Vezi programul detaliat în baza de date F1" : language === "sk" ? "→ Pozri si podrobný program v databáze F1" : language === "bg" ? "→ Виж подробната програма в базата данни F1" : language === "hr" ? "→ Pogledaj detaljan raspored u bazi podataka F1" : language === "sl" ? "→ Oglej si podroben urnik v bazi podatkov F1" : language === "lt" ? "→ Peržiūrėti išsamų tvarkaraštį F1 duomenų bazėje" : language === "lv" ? "→ Skatīt detalizētu grafiku F1 datubāzē" : language === "no" ? "→ Se den detaljerte tidsplanen i F1-databasen" : language === "fi" ? "→ Katso yksityiskohtainen aikataulu F1-tietokannasta" : language === "da" ? "→ Se den detaljerede tidsplan i F1-databasen" : language === "sv" ? "→ Se det detaljerade schemat i F1-databasen" : language === "pl" ? "→ Zobacz szczegółowy harmonogram w bazie F1" : language === "tr" ? "→ Ayrıntılı takvimi F1 veritabanında görüntüle" : language === "ru" ? "→ Подробное расписание в базе данных F1" : "→ View detailed schedule in F1 DB"}
        </Link>
      </div>
    </div>
  );
}
