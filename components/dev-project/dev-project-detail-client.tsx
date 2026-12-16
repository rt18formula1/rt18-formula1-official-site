"use client";

import { useState } from "react";
import { DeveloperProject } from "@/types/dev-project";
import { DevProjectModal } from "@/components/dev-project/dev-project-modal";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

interface DevProjectDetailClientProps {
  project: DeveloperProject;
}

export function DevProjectDetailClient({ project }: DevProjectDetailClientProps) {
  const { language, localize } = useLanguage();
  const [modalOpen, setModalOpen] = useState(true);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-5xl">
        <div className="mb-12">
          <Link
            href={localize("/portfolio")}
            className="text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 hover:text-black transition-colors flex items-center gap-2 group"
          >
            <span className="inline-block group-hover:-translate-x-1 rtl:group-hover:translate-x-1 rtl:-scale-x-100 transition-transform">←</span>
            {language === "zh" ? "返回作品集" : language === "es" ? "Volver al portafolio" : language === "fr" ? "Retour au portfolio" : language === "de" ? "Zurück zum Portfolio" : language === "it" ? "Torna al portfolio" : language === "pt" ? "Voltar ao portfólio" : language === "nl" ? "Terug naar portfolio" : language === "ko" ? "포트폴리오로 돌아가기" : language === "ar" ? "العودة إلى معرض الأعمال" : language === "hu" ? "Vissza a portfólióhoz" : language === "ro" ? "Înapoi la portofoliu" : language === "sk" ? "Späť na portfólio" : language === "bg" ? "Назад към портфолиото" : language === "hr" ? "Natrag na portfelj" : language === "sl" ? "Nazaj na portfelj" : language === "lt" ? "Atgal į portfelį" : language === "lv" ? "Atpakaļ uz portfeli" : language === "no" ? "Tilbake til portfolioen" : language === "fi" ? "Takaisin portfolioon" : language === "da" ? "Tilbage til portfolien" : language === "sv" ? "Tillbaka till portfolion" : language === "pl" ? "Wróć do portfolio" : language === "tr" ? "Portföye Dön" : language === "ru" ? "Назад к портфолио" : "Back to Portfolio"}
          </Link>
        </div>

        {/* Hero card — click to open modal */}
        <div
          onClick={() => setModalOpen(true)}
          className="group cursor-pointer rounded-3xl overflow-hidden border border-black/10 shadow-xl hover:shadow-2xl transition-all"
        >
          <div className="aspect-video bg-gray-100 relative overflow-hidden">
            <img
              src={project.mainVisualUrl}
              alt={project.projectName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
              <span className="bg-white px-6 py-3 rounded-full text-sm font-black uppercase tracking-widest rtl:tracking-normal opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
                {language === "zh" ? "查看详情" : language === "es" ? "Ver detalles" : language === "fr" ? "Voir les détails" : language === "de" ? "Details ansehen" : language === "it" ? "Vedi i dettagli" : language === "pt" ? "Ver detalhes" : language === "nl" ? "Details bekijken" : language === "ko" ? "자세히 보기" : language === "ar" ? "عرض التفاصيل" : language === "hu" ? "Részletek megjelenítése" : language === "ro" ? "Afișează detaliile" : language === "sk" ? "Zobraziť podrobnosti" : language === "bg" ? "Виж подробности" : language === "hr" ? "Pogledaj detalje" : language === "sl" ? "Oglej si podrobnosti" : language === "lt" ? "Peržiūrėti detales" : language === "lv" ? "Skatīt detaļas" : language === "no" ? "Vis detaljer" : language === "fi" ? "Näytä tiedot" : language === "da" ? "Vis detaljer" : language === "sv" ? "Visa detaljer" : language === "pl" ? "Zobacz szczegóły" : language === "tr" ? "Ayrıntıları Gör" : language === "ru" ? "Подробнее" : "View Details"}
              </span>
            </div>
          </div>
          <div className="p-8 md:p-12">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] rtl:tracking-normal text-gray-400 mb-3">
              {language === "zh" ? "开发项目" : language === "es" ? "Proyecto de desarrollo" : language === "fr" ? "Projet de développement" : language === "de" ? "Entwicklungsprojekt" : language === "it" ? "Progetto di sviluppo" : language === "pt" ? "Projeto de desenvolvimento" : language === "nl" ? "Ontwikkelproject" : language === "ko" ? "개발 프로젝트" : language === "ar" ? "مشروع تطويري" : language === "hu" ? "Fejlesztési projekt" : language === "ro" ? "Proiect de dezvoltare" : language === "sk" ? "Vývojový projekt" : language === "bg" ? "Проект в разработка" : language === "hr" ? "Projekt u razvoju" : language === "sl" ? "Projekt v razvoju" : language === "lt" ? "Kūrimo projektas" : language === "lv" ? "Izstrādes projekts" : language === "no" ? "Utviklingsprosjekt" : language === "fi" ? "Kehitysprojekti" : language === "da" ? "Udviklingsprojekt" : language === "sv" ? "Utvecklingsprojekt" : language === "pl" ? "Projekt deweloperski" : language === "tr" ? "Geliştirme Projesi" : language === "ru" ? "Проект разработки" : "Developer Project"}
            </p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight rtl:tracking-normaler mb-4">
              {project.projectName}
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              {project.shortDescription}
            </p>
          </div>
        </div>

        {/* Quick info pills */}
        <div className="flex flex-wrap gap-3 mt-8 mb-4">
          {project.information.flatMap(cat =>
            cat.items.filter(item => cat.category === "GENERAL").map((item, i) => (
              <span
                key={i}
                className="px-4 py-2 border border-black/10 rounded-full text-xs font-bold bg-gray-50"
              >
                <span className="text-gray-400 me-2">{item.label}</span>
                {Array.isArray(item.value) ? item.value.join(", ") : String(item.value)}
              </span>
            ))
          )}
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => setModalOpen(true)}
            className="px-8 py-3 bg-black text-white rounded-full text-sm font-bold hover:bg-gray-800 transition-colors"
          >
            View Full Details
          </button>
          <Link
            href={`/portfolio/dev/${project.id}/print`}
            target="_blank"
            className="px-8 py-3 border border-black/20 rounded-full text-sm font-bold hover:border-black/60 transition-colors flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            Print / PDF
          </Link>
        </div>
      </main>
      <SiteFooter />

      <DevProjectModal
        project={project}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
