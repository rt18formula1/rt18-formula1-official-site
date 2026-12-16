"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { DbEvent } from "@/lib/supabase-queries";
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths 
} from "date-fns";
import { ja as jaLocale, enUS, zhCN, es as esLocale, fr as frLocale, de as deLocale, it as itLocale, ptBR, nl as nlLocale, ko as koLocale, ar as arLocale, ru as ruLocale, tr as trLocale, pl as plLocale, sv as svLocale, da as daLocale, fi as fiLocale, nb as nbLocale, hu as huLocale, ro as roLocale, sk as skLocale, bg as bgLocale, hr as hrLocale, sl as slLocale, lt as ltLocale, lv as lvLocale } from "date-fns/locale";
import { useLanguage } from "@/components/providers/language-provider";

export default function CalendarPageClient({ initialEvents }: { initialEvents: DbEvent[] }) {
  const { language } = useLanguage();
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
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<DbEvent | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const getEventsForDay = (day: Date) => {
    return initialEvents.filter(event => isSameDay(new Date(event.start_time), day));
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-20 max-w-6xl">
        <header className="mb-6 md:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 mb-6 md:mb-8">
            <div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight rtl:tracking-normaler">{ja ? "カレンダー" : zh ? "日历" : es ? "Calendario" : fr ? "Calendrier" : de ? "Kalender" : it ? "Calendario" : pt ? "Calendário" : nl ? "Kalender" : ko ? "캘린더" : ar ? "التقويم" : hu ? "Naptár" : ro ? "Calendar" : sk ? "Kalendár" : bg ? "Календар" : hr ? "Kalendar" : sl ? "Koledar" : lt ? "Kalendorius" : lv ? "Kalendārs" : no ? "Kalender" : fi ? "Kalenteri" : da ? "Kalender" : sv ? "Kalender" : pl ? "Kalendarz" : tr ? "Takvim" : ru ? "Календарь" : "Calendar"}</h1>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="/api/calendar/export"
                className="px-6 py-3 bg-black text-white rounded-full text-xs font-black uppercase tracking-widest rtl:tracking-normal hover:scale-105 transition-all shadow-xl"
              >
                {ja ? "自分のカレンダーに同期 (iCal)" : zh ? "同步到我的日历 (iCal)" : es ? "Sincronizar con mi calendario (iCal)" : fr ? "Synchroniser avec mon calendrier (iCal)" : de ? "Mit meinem Kalender synchronisieren (iCal)" : it ? "Sincronizza con il mio calendario (iCal)" : pt ? "Sincronizar com meu calendário (iCal)" : nl ? "Synchroniseren met mijn agenda (iCal)" : ko ? "내 캘린더에 동기화 (iCal)" : ar ? "المزامنة مع تقويمي (iCal)" : hu ? "Szinkronizálás a naptárammal (iCal)" : ro ? "Sincronizează cu calendarul meu (iCal)" : sk ? "Synchronizovať s mojím kalendárom (iCal)" : bg ? "Синхронизирай с моя календар (iCal)" : hr ? "Sinkroniziraj s mojim kalendarom (iCal)" : sl ? "Sinhroniziraj z mojim koledarjem (iCal)" : lt ? "Sinchronizuoti su mano kalendoriumi (iCal)" : lv ? "Sinhronizēt ar manu kalendāru (iCal)" : no ? "Synkroniser til kalenderen min (iCal)" : fi ? "Synkronoi kalenteriini (iCal)" : da ? "Synkroniser med min kalender (iCal)" : sv ? "Synkronisera med min kalender (iCal)" : pl ? "Synchronizuj z moim kalendarzem (iCal)" : tr ? "Takvimimle Senkronize Et (iCal)" : ru ? "Синхронизировать с моим календарём (iCal)" : "Sync to My Calendar (iCal)"}
              </a>
            </div>
          </div>
        </header>

        <div className="bg-white border border-black/10 rounded-2xl md:rounded-[32px] overflow-hidden shadow-2xl">
          <div className="p-4 md:p-8 border-b border-black/10 flex items-center justify-between bg-gray-50/50">
            <h2 className="text-xl md:text-3xl font-black tracking-tight rtl:tracking-normaler uppercase">
              {format(currentDate, ja ? "yyyy年 M月" : zh ? "yyyy年M月" : es ? "MMMM 'de' yyyy" : fr ? "MMMM yyyy" : de ? "MMMM yyyy" : it ? "MMMM yyyy" : pt ? "MMMM 'de' yyyy" : nl ? "MMMM yyyy" : ko ? "yyyy년 MMMM" : ar ? "MMMM yyyy" : hu ? "yyyy. MMMM" : ro ? "MMMM yyyy" : sk ? "MMMM yyyy" : bg ? "MMMM yyyy" : hr ? "MMMM yyyy." : sl ? "MMMM yyyy" : lt ? "yyyy 'm.' MMMM" : lv ? "yyyy. 'gada' MMMM" : no ? "MMMM yyyy" : fi ? "MMMM yyyy" : da ? "MMMM yyyy" : sv ? "MMMM yyyy" : pl ? "MMMM yyyy" : tr ? "MMMM yyyy" : ru ? "MMMM yyyy" : "MMMM yyyy", { locale: ja ? jaLocale : zh ? zhCN : es ? esLocale : fr ? frLocale : de ? deLocale : it ? itLocale : pt ? ptBR : nl ? nlLocale : ko ? koLocale : ar ? arLocale : hu ? huLocale : ro ? roLocale : sk ? skLocale : bg ? bgLocale : hr ? hrLocale : sl ? slLocale : lt ? ltLocale : lv ? lvLocale : no ? nbLocale : fi ? fiLocale : da ? daLocale : sv ? svLocale : pl ? plLocale : tr ? trLocale : ru ? ruLocale : enUS })}
            </h2>
            <div className="flex gap-2">
              <button onClick={prevMonth} className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-black/10 hover:bg-black hover:text-white transition-all font-bold rtl:-scale-x-100">←</button>
              <button onClick={nextMonth} className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-black/10 hover:bg-black hover:text-white transition-all font-bold rtl:-scale-x-100">→</button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-black/10 bg-white">
            {(ja ? ["日", "月", "火", "水", "木", "金", "土"] : zh ? ["日", "一", "二", "三", "四", "五", "六"] : es ? ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"] : fr ? ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."] : de ? ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"] : it ? ["dom", "lun", "mar", "mer", "gio", "ven", "sab"] : pt ? ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"] : nl ? ["zo", "ma", "di", "wo", "do", "vr", "za"] : ko ? ["일", "월", "화", "수", "목", "금", "토"] : ar ? ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"] : hu ? ["vas", "hét", "ked", "sze", "csü", "pén", "szo"] : ro ? ["dum.", "lun.", "mar.", "mie.", "joi", "vin.", "sâm."] : sk ? ["ne", "po", "ut", "st", "št", "pi", "so"] : bg ? ["нд", "пн", "вт", "ср", "чт", "пт", "сб"] : hr ? ["ned", "pon", "uto", "sri", "čet", "pet", "sub"] : sl ? ["ned", "pon", "tor", "sre", "čet", "pet", "sob"] : lt ? ["sk", "pr", "an", "tr", "kt", "pn", "št"] : lv ? ["sv.", "pirmd.", "otrd.", "trešd.", "ceturtd.", "piektd.", "sestd."] : no ? ["søn", "man", "tir", "ons", "tor", "fre", "lør"] : fi ? ["su", "ma", "ti", "ke", "to", "pe", "la"] : da ? ["søn", "man", "tirs", "ons", "tors", "fre", "lør"] : sv ? ["sön", "mån", "tis", "ons", "tor", "fre", "lör"] : pl ? ["niedz.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."] : tr ? ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"] : ru ? ["вс", "пн", "вт", "ср", "чт", "пт", "сб"] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]).map((day) => (
              <div key={day} className="py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 bg-black/5 gap-[1px]">
            {days.map((day, idx) => {
              const dayEvents = getEventsForDay(day);
              const isCurrentMonth = isSameMonth(day, monthStart);
              const isToday = isSameDay(day, new Date());

              return (
                <div
                  key={idx}
                  className={`min-h-[60px] md:min-h-[140px] p-1 md:p-4 bg-white transition-all hover:bg-gray-50/50 ${!isCurrentMonth ? "opacity-30" : ""}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs md:text-lg font-black tracking-tight rtl:tracking-normaler ${isToday ? "w-6 h-6 md:w-8 md:h-8 flex items-center justify-center bg-blue-600 text-white rounded-full" : ""}`}>
                      {format(day, "d")}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {dayEvents.map((event) => (
                      <button
                        key={event.id}
                        onClick={() => setSelectedEvent(event)}
                        className={`w-full text-start text-[9px] font-black p-1.5 rounded-lg truncate border transition-all ${
                          event.source === 'google' 
                            ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100' 
                            : 'bg-black text-white border-black hover:bg-gray-800'
                        }`}
                      >
                        {event.title}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div 
            className="bg-white w-full max-w-2xl max-h-[90vh] rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-2 shrink-0 ${selectedEvent.source === 'google' ? 'bg-blue-600' : 'bg-black'}`} />
            
            <div className="overflow-y-auto flex-1 custom-scrollbar">
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-start mb-8">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest rtl:tracking-normal ${selectedEvent.source === 'google' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                    {selectedEvent.source === 'google' ? 'Race Schedule' : 'Event'}
                  </span>
                  <button onClick={() => setSelectedEvent(null)} className="text-gray-400 hover:text-black text-2xl p-2 -me-2 -mt-2 transition-colors">✕</button>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-black tracking-tight rtl:tracking-normaler mb-8 leading-tight">
                  {selectedEvent.title}
                </h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-xl shrink-0">📅</div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-1">{ja ? "日時" : zh ? "日期与时间" : es ? "Fecha y hora" : fr ? "Date et heure" : de ? "Datum und Uhrzeit" : it ? "Data e ora" : pt ? "Data e hora" : nl ? "Datum en tijd" : ko ? "날짜와 시간" : ar ? "التاريخ والوقت" : hu ? "Dátum és időpont" : ro ? "Data și ora" : sk ? "Dátum a čas" : bg ? "Дата и час" : hr ? "Datum i vrijeme" : sl ? "Datum in čas" : lt ? "Data ir laikas" : lv ? "Datums un laiks" : no ? "Dato og klokkeslett" : fi ? "Päivämäärä ja kellonaika" : da ? "Dato og tid" : sv ? "Datum och tid" : pl ? "Data i godzina" : tr ? "Tarih ve Saat" : ru ? "Дата и время" : "Date & Time"}</p>
                      <p className="font-bold text-lg">
                        {format(new Date(selectedEvent.start_time), ja ? "yyyy年M月d日 HH:mm" : zh ? "yyyy年M月d日 HH:mm" : es ? "d 'de' MMMM 'de' yyyy, HH:mm" : fr ? "d MMMM yyyy, HH:mm" : de ? "d. MMMM yyyy, HH:mm" : it ? "d MMMM yyyy, HH:mm" : pt ? "d 'de' MMMM 'de' yyyy, HH:mm" : nl ? "d MMMM yyyy, HH:mm" : ko ? "yyyy년 MMMM d일 HH:mm" : ar ? "d MMMM yyyy، HH:mm" : hu ? "yyyy. MMMM d. HH:mm" : ro ? "d MMMM yyyy, HH:mm" : sk ? "d. MMMM yyyy, HH:mm" : bg ? "d MMMM yyyy, HH:mm" : hr ? "d. MMMM yyyy., HH:mm" : sl ? "d. MMMM yyyy, HH:mm" : lt ? "yyyy 'm.' MMMM d 'd.' HH:mm" : lv ? "yyyy. 'gada' d. MMMM, HH:mm" : no ? "d. MMMM yyyy 'kl.' HH:mm" : fi ? "d. MMMM yyyy 'klo' HH:mm" : da ? "d. MMMM yyyy @ HH:mm" : sv ? "d MMMM yyyy @ HH:mm" : pl ? "d MMMM yyyy @ HH:mm" : tr ? "d MMMM yyyy @ HH:mm" : ru ? "d MMMM yyyy @ HH:mm" : "MMMM d, yyyy @ HH:mm", { locale: ja ? jaLocale : zh ? zhCN : es ? esLocale : fr ? frLocale : de ? deLocale : it ? itLocale : pt ? ptBR : nl ? nlLocale : ko ? koLocale : ar ? arLocale : hu ? huLocale : ro ? roLocale : sk ? skLocale : bg ? bgLocale : hr ? hrLocale : sl ? slLocale : lt ? ltLocale : lv ? lvLocale : no ? nbLocale : fi ? fiLocale : da ? daLocale : sv ? svLocale : pl ? plLocale : tr ? trLocale : ru ? ruLocale : enUS })}
                      </p>
                    </div>
                  </div>

                  {selectedEvent.location && (
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-xl shrink-0">📍</div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-1">{ja ? "場所" : zh ? "地点" : es ? "Lugar" : fr ? "Lieu" : de ? "Ort" : it ? "Luogo" : pt ? "Local" : nl ? "Locatie" : ko ? "장소" : ar ? "المكان" : hu ? "Helyszín" : ro ? "Locație" : sk ? "Miesto" : bg ? "Място" : hr ? "Mjesto" : sl ? "Kraj" : lt ? "Vieta" : lv ? "Vieta" : no ? "Sted" : fi ? "Paikka" : da ? "Sted" : sv ? "Plats" : pl ? "Miejsce" : tr ? "Konum" : ru ? "Место" : "Location"}</p>
                        <p className="font-bold text-lg">{selectedEvent.location}</p>
                      </div>
                    </div>
                  )}

                  {selectedEvent.description && (
                    <div className="pt-8 border-t border-black/5">
                      <p className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-4">{ja ? "詳細" : zh ? "详情" : es ? "Detalles" : fr ? "Détails" : de ? "Details" : it ? "Dettagli" : pt ? "Detalhes" : nl ? "Details" : ko ? "상세 정보" : ar ? "التفاصيل" : hu ? "Részletek" : ro ? "Detalii" : sk ? "Podrobnosti" : bg ? "Подробности" : hr ? "Detalji" : sl ? "Podrobnosti" : lt ? "Detalės" : lv ? "Detaļas" : no ? "Detaljer" : fi ? "Tiedot" : da ? "Detaljer" : sv ? "Detaljer" : pl ? "Szczegóły" : tr ? "Ayrıntıları Gör" : ru ? "Подробнее" : "Details"}</p>
                      <div className="text-sm text-gray-600 leading-relaxed font-medium whitespace-pre-wrap break-words">
                        {selectedEvent.description}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-black/5 bg-gray-50/50">
              <button 
                onClick={() => setSelectedEvent(null)}
                className="w-full py-4 bg-black text-white font-black uppercase tracking-[0.2em] rtl:tracking-normal text-xs rounded-2xl hover:bg-gray-800 transition-all shadow-xl"
              >
                {ja ? "閉じる" : zh ? "关闭" : es ? "Cerrar" : fr ? "Fermer" : de ? "Schließen" : it ? "Chiudi" : pt ? "Fechar" : nl ? "Sluiten" : ko ? "닫기" : ar ? "إغلاق" : hu ? "Részletek bezárása" : ro ? "Închide detaliile" : sk ? "Zavrieť podrobnosti" : bg ? "Затвори подробностите" : hr ? "Zatvori detalje" : sl ? "Zapri podrobnosti" : lt ? "Uždaryti detales" : lv ? "Aizvērt detaļas" : no ? "Lukk detaljer" : fi ? "Sulje tiedot" : da ? "Luk detaljer" : sv ? "Stäng detaljer" : pl ? "Zamknij szczegóły" : tr ? "Ayrıntıları Kapat" : ru ? "Закрыть подробности" : "Close Details"}
              </button>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
