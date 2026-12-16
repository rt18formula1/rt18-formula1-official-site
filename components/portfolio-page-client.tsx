"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";
import type { DbPortfolio, DbAlbum } from "@/lib/supabase-queries";
import { DeveloperProject } from "@/types/dev-project";
import { DevProjectModal } from "@/components/dev-project/dev-project-modal";

type Crumb = { id: string | null; title: string };

export default function PortfolioPageClient({
  portfolio,
  albums,
  mapping = [],
  devProjects = [],
}: {
  portfolio: DbPortfolio[];
  albums: DbAlbum[];
  mapping?: { portfolio_id: string; album_id: string }[];
  devProjects?: DeveloperProject[];
}) {
  const { language, localize} = useLanguage();

  const [activeTab, setActiveTab] = useState<"collections" | "albums" | "dev_projects">("collections");
  const [selectedDevProject, setSelectedDevProject] = useState<DeveloperProject | null>(null);
  const [breadcrumbs, setBreadcrumbs] = useState<Crumb[]>([
    { id: null, title: language === "ja" ? "ホーム" : language === "zh" ? "首页" : language === "es" ? "Inicio" : language === "fr" ? "Accueil" : language === "de" ? "Startseite" : language === "it" ? "Home" : language === "pt" ? "Início" : language === "nl" ? "Home" : language === "ko" ? "홈" : language === "ar" ? "الرئيسية" : language === "hu" ? "Főoldal" : language === "ro" ? "Acasă" : language === "sk" ? "Domov" : language === "bg" ? "Начало" : language === "hr" ? "Početna" : language === "sl" ? "Domov" : language === "lt" ? "Pradžia" : language === "lv" ? "Sākums" : language === "no" ? "Forside" : language === "fi" ? "Etusivu" : language === "da" ? "Forside" : language === "sv" ? "Startsida" : language === "pl" ? "Strona główna" : language === "tr" ? "Ana Sayfa" : language === "ru" ? "Главная" : "Home" }
  ]);
  
  const currentAlbumId = breadcrumbs[breadcrumbs.length - 1]?.id ?? null;

  const currentLevelAlbums = useMemo(() => {
    if (activeTab === "albums") {
      return albums.filter(a => a.type === "portfolio" && a.parent_id === currentAlbumId);
    }
    return [];
  }, [albums, currentAlbumId, activeTab]);

  const currentLevelWorks = useMemo(() => {
    if (activeTab === "collections") {
      // Collectionsタブでは全ての作品を表示
      return portfolio;
    }
    // Albumsタブでは現在のアルバム内の作品のみを表示
    if (currentAlbumId === null) {
      // ルートレベルでは作品を表示しない（アルバムのみを表示）
      return [];
    }
    const itemIds = new Set(mapping.filter(m => m.album_id === currentAlbumId).map(m => m.portfolio_id));
    return portfolio.filter(p => itemIds.has(p.id));
  }, [portfolio, currentAlbumId, mapping, activeTab]);

  const title = language === "ja" ? "ポートフォリオ" : language === "zh" ? "作品集" : language === "es" ? "Portafolio" : language === "fr" ? "Portfolio" : language === "de" ? "Portfolio" : language === "it" ? "Portfolio" : language === "pt" ? "Portfólio" : language === "nl" ? "Portfolio" : language === "ko" ? "포트폴리오" : language === "ar" ? "معرض الأعمال" : language === "hu" ? "Portfólió" : language === "ro" ? "Portofoliu" : language === "sk" ? "Portfólio" : language === "bg" ? "Портфолио" : language === "hr" ? "Portfelj" : language === "sl" ? "Portfelj" : language === "lt" ? "Portfelis" : language === "lv" ? "Portfelis" : language === "no" ? "Portfolio" : language === "fi" ? "Portfolio" : language === "da" ? "Portfolio" : language === "sv" ? "Portfolio" : language === "pl" ? "Portfolio" : language === "tr" ? "Portföy" : language === "ru" ? "Портфолио" : "Portfolio";

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      
      <div className="flex-1">
        <header className="bg-white border-b border-black/10 py-8 md:py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl md:text-6xl font-black mb-4 md:mb-8 tracking-tight rtl:tracking-normaler">{title}</h1>
            
            {/* Tab Navigation */}
            <div className="flex border-b border-black/10 mb-8">
              <button
                onClick={() => {
                  setActiveTab("collections");
                  setBreadcrumbs([{ id: null, title: language === "ja" ? "ホーム" : language === "zh" ? "首页" : language === "es" ? "Inicio" : language === "fr" ? "Accueil" : language === "de" ? "Startseite" : language === "it" ? "Home" : language === "pt" ? "Início" : language === "nl" ? "Home" : language === "ko" ? "홈" : language === "ar" ? "الرئيسية" : language === "hu" ? "Főoldal" : language === "ro" ? "Acasă" : language === "sk" ? "Domov" : language === "bg" ? "Начало" : language === "hr" ? "Početna" : language === "sl" ? "Domov" : language === "lt" ? "Pradžia" : language === "lv" ? "Sākums" : language === "no" ? "Forside" : language === "fi" ? "Etusivu" : language === "da" ? "Forside" : language === "sv" ? "Startsida" : language === "pl" ? "Strona główna" : language === "tr" ? "Ana Sayfa" : language === "ru" ? "Главная" : "Home" }]);
                }}
                className={`px-6 py-3 text-sm font-black uppercase tracking-widest rtl:tracking-normal transition-colors border-b-2 ${
                  activeTab === "collections"
                    ? "text-black border-black"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                {language === "ja" ? "コレクション" : language === "zh" ? "合集" : language === "es" ? "Colecciones" : language === "fr" ? "Collections" : language === "de" ? "Sammlungen" : language === "it" ? "Collezioni" : language === "pt" ? "Coleções" : language === "nl" ? "Collecties" : language === "ko" ? "컬렉션" : language === "ar" ? "المجموعات" : language === "hu" ? "Gyűjtemények" : language === "ro" ? "Colecții" : language === "sk" ? "Zbierky" : language === "bg" ? "Колекции" : language === "hr" ? "Zbirke" : language === "sl" ? "Zbirke" : language === "lt" ? "Kolekcijos" : language === "lv" ? "Kolekcijas" : language === "no" ? "Samlinger" : language === "fi" ? "Kokoelmat" : language === "da" ? "Samlinger" : language === "sv" ? "Samlingar" : language === "pl" ? "Kolekcje" : language === "tr" ? "Koleksiyonlar" : language === "ru" ? "Коллекции" : "Collections"}
              </button>
              <button
                onClick={() => {
                  setActiveTab("albums");
                  setBreadcrumbs([{ id: null, title: language === "ja" ? "ホーム" : language === "zh" ? "首页" : language === "es" ? "Inicio" : language === "fr" ? "Accueil" : language === "de" ? "Startseite" : language === "it" ? "Home" : language === "pt" ? "Início" : language === "nl" ? "Home" : language === "ko" ? "홈" : language === "ar" ? "الرئيسية" : language === "hu" ? "Főoldal" : language === "ro" ? "Acasă" : language === "sk" ? "Domov" : language === "bg" ? "Начало" : language === "hr" ? "Početna" : language === "sl" ? "Domov" : language === "lt" ? "Pradžia" : language === "lv" ? "Sākums" : language === "no" ? "Forside" : language === "fi" ? "Etusivu" : language === "da" ? "Forside" : language === "sv" ? "Startsida" : language === "pl" ? "Strona główna" : language === "tr" ? "Ana Sayfa" : language === "ru" ? "Главная" : "Home" }]);
                }}
                className={`px-6 py-3 text-sm font-black uppercase tracking-widest rtl:tracking-normal transition-colors border-b-2 ${
                  activeTab === "albums"
                    ? "text-black border-black"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                {language === "ja" ? "アルバム" : language === "zh" ? "相册" : language === "es" ? "Álbumes" : language === "fr" ? "Albums" : language === "de" ? "Alben" : language === "it" ? "Album" : language === "pt" ? "Álbum" : language === "nl" ? "Albums" : language === "ko" ? "앨범" : language === "ar" ? "الألبومات" : language === "hu" ? "Album" : language === "ro" ? "Album" : language === "sk" ? "Album" : language === "bg" ? "Албум" : language === "hr" ? "Album" : language === "sl" ? "Album" : language === "lt" ? "Albumas" : language === "lv" ? "Albums" : language === "no" ? "Album" : language === "fi" ? "Albumi" : language === "da" ? "Album" : language === "sv" ? "Album" : language === "pl" ? "Albumy" : language === "tr" ? "Albümler" : language === "ru" ? "Альбомы" : "Albums"}
              </button>
              <button
                onClick={() => {
                  setActiveTab("dev_projects");
                  setBreadcrumbs([{ id: null, title: language === "ja" ? "ホーム" : language === "zh" ? "首页" : language === "es" ? "Inicio" : language === "fr" ? "Accueil" : language === "de" ? "Startseite" : language === "it" ? "Home" : language === "pt" ? "Início" : language === "nl" ? "Home" : language === "ko" ? "홈" : language === "ar" ? "الرئيسية" : language === "hu" ? "Főoldal" : language === "ro" ? "Acasă" : language === "sk" ? "Domov" : language === "bg" ? "Начало" : language === "hr" ? "Početna" : language === "sl" ? "Domov" : language === "lt" ? "Pradžia" : language === "lv" ? "Sākums" : language === "no" ? "Forside" : language === "fi" ? "Etusivu" : language === "da" ? "Forside" : language === "sv" ? "Startsida" : language === "pl" ? "Strona główna" : language === "tr" ? "Ana Sayfa" : language === "ru" ? "Главная" : "Home" }]);
                }}
                className={`px-6 py-3 text-sm font-black uppercase tracking-widest rtl:tracking-normal transition-colors border-b-2 ${
                  activeTab === "dev_projects"
                    ? "text-black border-black"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                {language === "ja" ? "開発プロジェクト" : language === "zh" ? "开发项目" : language === "es" ? "Proyectos de desarrollo" : language === "fr" ? "Projets de développement" : language === "de" ? "Entwicklungsprojekte" : language === "it" ? "Progetti di sviluppo" : language === "pt" ? "Projetos de desenvolvimento" : language === "nl" ? "Ontwikkelprojecten" : language === "ko" ? "개발 프로젝트" : language === "ar" ? "مشروع تطويري" : language === "hu" ? "Fejlesztési projekt" : language === "ro" ? "Proiect de dezvoltare" : language === "sk" ? "Vývojový projekt" : language === "bg" ? "Проект в разработка" : language === "hr" ? "Projekt u razvoju" : language === "sl" ? "Projekt v razvoju" : language === "lt" ? "Kūrimo projektas" : language === "lv" ? "Izstrādes projekts" : language === "no" ? "Utviklingsprosjekt" : language === "fi" ? "Kehitysprojekti" : language === "da" ? "Udviklingsprojekt" : language === "sv" ? "Utvecklingsprojekt" : language === "pl" ? "Projekty deweloperskie" : language === "tr" ? "Geliştirme Projeleri" : language === "ru" ? "Проекты разработки" : "Dev Projects"}
              </button>
            </div>
            
            {/* Breadcrumbs (only show for Albums tab) */}
            {activeTab === "albums" && (
              <nav className="flex items-center gap-2 md:gap-3 text-xs md:text-sm font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 flex-wrap">
                {breadcrumbs.map((crumb, idx) => (
                  <div key={crumb.id || 'root'} className="flex items-center gap-3">
                    <button 
                      onClick={() => setBreadcrumbs(breadcrumbs.slice(0, idx + 1))}
                      className={`hover:text-black transition-colors ${idx === breadcrumbs.length - 1 ? 'text-black border-b-2 border-black' : ''}`}
                    >
                      {crumb.title}
                    </button>
                    {idx < breadcrumbs.length - 1 && <span className="opacity-30">/</span>}
                  </div>
                ))}
              </nav>
            )}
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-16">
          {/* Albums section (only show in Albums tab) */}
          {activeTab === "albums" && currentLevelAlbums.length > 0 && (
            <div className="mb-20">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400 mb-10">
                {language === "ja" ? "アルバム" : language === "zh" ? "相册" : language === "es" ? "Álbumes" : language === "fr" ? "Albums" : language === "de" ? "Alben" : language === "it" ? "Album" : language === "pt" ? "Álbum" : language === "nl" ? "Albums" : language === "ko" ? "앨범" : language === "ar" ? "الألبومات" : language === "hu" ? "Album" : language === "ro" ? "Album" : language === "sk" ? "Album" : language === "bg" ? "Албум" : language === "hr" ? "Album" : language === "sl" ? "Album" : language === "lt" ? "Albumas" : language === "lv" ? "Albums" : language === "no" ? "Album" : language === "fi" ? "Albumi" : language === "da" ? "Album" : language === "sv" ? "Album" : language === "pl" ? "Albumy" : language === "tr" ? "Albümler" : language === "ru" ? "Альбомы" : "Albums"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
                {currentLevelAlbums.map((album) => (
                  <button
                    key={album.id}
                    onClick={() => setBreadcrumbs([...breadcrumbs, { id: album.id, title: (language === "ja" || language === "zh") ? album.name_ja || album.name_en : album.name_en }])}
                    className="group text-start border border-black/10 rounded-2xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className="aspect-square bg-black/5 relative overflow-hidden">
                      {album.cover_image_url ? (
                        <img 
                          src={album.cover_image_url} 
                          alt="" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">📁</div>
                      )}
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="bg-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest rtl:tracking-normal shadow-xl">Explore</span>
                      </div>
                    </div>
                    <div className="p-4 md:p-8">
                      <h3 className="font-black text-lg md:text-2xl mb-2">{(language === "ja" || language === "zh") ? album.name_ja || album.name_en : album.name_en}</h3>
                      <p className="text-sm text-gray-500 font-medium leading-relaxed line-clamp-2">
                        {(language === "ja" || language === "zh") ? album.description_ja || album.description_en : album.description_en}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Works / Dev Projects section */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400 mb-10">
              {activeTab === "collections" 
                ? (language === "ja" ? "全作品" : language === "zh" ? "全部作品" : language === "es" ? "Todas las obras" : language === "fr" ? "Toutes les œuvres" : language === "de" ? "Alle Werke" : language === "it" ? "Tutte le opere" : language === "pt" ? "Todas as obras" : language === "nl" ? "Alle werken" : language === "ko" ? "모든 작품" : language === "ar" ? "جميع الأعمال" : language === "hu" ? "Minden alkotás" : language === "ro" ? "Toate lucrările" : language === "sk" ? "Všetky diela" : language === "bg" ? "Всички творби" : language === "hr" ? "Svi radovi" : language === "sl" ? "Vsa dela" : language === "lt" ? "Visi darbai" : language === "lv" ? "Visi darbi" : language === "no" ? "Alle verk" : language === "fi" ? "Kaikki teokset" : language === "da" ? "Alle værker" : language === "sv" ? "Alla verk" : language === "pl" ? "Wszystkie prace" : language === "tr" ? "Tüm Çalışmalar" : language === "ru" ? "Все работы" : "All Works")
                : activeTab === "dev_projects"
                  ? (language === "ja" ? "開発プロジェクト" : language === "zh" ? "开发项目" : language === "es" ? "Proyectos de desarrollo" : language === "fr" ? "Projets de développement" : language === "de" ? "Entwicklungsprojekte" : language === "it" ? "Progetti di sviluppo" : language === "pt" ? "Projetos de desenvolvimento" : language === "nl" ? "Ontwikkelprojecten" : language === "ko" ? "개발 프로젝트" : language === "ar" ? "مشروع تطويري" : language === "hu" ? "Fejlesztési projekt" : language === "ro" ? "Proiect de dezvoltare" : language === "sk" ? "Vývojový projekt" : language === "bg" ? "Проект в разработка" : language === "hr" ? "Projekt u razvoju" : language === "sl" ? "Projekt v razvoju" : language === "lt" ? "Kūrimo projektas" : language === "lv" ? "Izstrādes projekts" : language === "no" ? "Utviklingsprosjekt" : language === "fi" ? "Kehitysprojekti" : language === "da" ? "Udviklingsprojekt" : language === "sv" ? "Utvecklingsprojekt" : language === "pl" ? "Projekty deweloperskie" : language === "tr" ? "Geliştirme Projeleri" : language === "ru" ? "Проекты разработки" : "Developer Projects")
                  : (currentAlbumId ? (language === "ja" ? "このアルバム内の作品" : language === "zh" ? "该相册中的作品" : language === "es" ? "Obras de este álbum" : language === "fr" ? "Œuvres de cet album" : language === "de" ? "Werke in diesem Album" : language === "it" ? "Opere in questo album" : language === "pt" ? "Obras neste álbum" : language === "nl" ? "Werken in dit album" : language === "ko" ? "이 앨범의 작품" : language === "ar" ? "أعمال هذا الألبوم" : language === "hu" ? "Alkotások ebben az albumban" : language === "ro" ? "Lucrări din acest album" : language === "sk" ? "Diela v tomto albume" : language === "bg" ? "Творби в този албум" : language === "hr" ? "Radovi u ovom albumu" : language === "sl" ? "Dela v tem albumu" : language === "lt" ? "Šio albumo darbai" : language === "lv" ? "Šī albuma darbi" : language === "no" ? "Verk i dette albumet" : language === "fi" ? "Tämän albumin teokset" : language === "da" ? "Værker i dette album" : language === "sv" ? "Verk i detta album" : language === "pl" ? "Prace w tym albumie" : language === "tr" ? "Bu albümdeki çalışmalar" : language === "ru" ? "Работы в этом альбоме" : "Works in this album") : (language === "ja" ? "全作品" : language === "zh" ? "全部作品" : language === "es" ? "Todas las obras" : language === "fr" ? "Toutes les œuvres" : language === "de" ? "Alle Werke" : language === "it" ? "Tutte le opere" : language === "pt" ? "Todas as obras" : language === "nl" ? "Alle werken" : language === "ko" ? "모든 작품" : language === "ar" ? "جميع الأعمال" : language === "hu" ? "Minden alkotás" : language === "ro" ? "Toate lucrările" : language === "sk" ? "Všetky diela" : language === "bg" ? "Всички творби" : language === "hr" ? "Svi radovi" : language === "sl" ? "Vsa dela" : language === "lt" ? "Visi darbai" : language === "lv" ? "Visi darbi" : language === "no" ? "Alle verk" : language === "fi" ? "Kaikki teokset" : language === "da" ? "Alle værker" : language === "sv" ? "Alla verk" : language === "pl" ? "Wszystkie prace" : language === "tr" ? "Tüm Çalışmalar" : language === "ru" ? "Все работы" : "All Works"))
              }
            </h2>
            
            {activeTab === "dev_projects" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10 mb-20">
                {devProjects.length > 0 ? devProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => setSelectedDevProject(project)}
                    className="group cursor-pointer border border-black/10 rounded-2xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
                  >
                    <div className="aspect-video bg-gray-100 relative overflow-hidden shrink-0">
                      <img 
                        src={project.mainVisualUrl} 
                        alt="" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute top-4 start-4 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider rtl:tracking-normal shadow-lg">
                        Dev Project
                      </div>
                    </div>
                    <div className="p-4 md:p-6 flex-1 flex flex-col">
                      <h3 className="font-black text-lg md:text-xl group-hover:text-blue-600 transition-colors mb-2 line-clamp-1">
                        {project.projectName}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>
                )) : (
                  <p className="text-gray-400 font-bold italic col-span-full">{language === "ja" ? "開発プロジェクトが見つかりません" : language === "zh" ? "未找到开发项目" : language === "es" ? "No se han encontrado proyectos de desarrollo." : language === "fr" ? "Aucun projet de développement trouvé." : language === "de" ? "Keine Entwicklungsprojekte gefunden." : language === "it" ? "Nessun progetto di sviluppo trovato." : language === "pt" ? "Nenhum projeto de desenvolvimento encontrado." : language === "nl" ? "Geen ontwikkelprojecten gevonden." : language === "ko" ? "개발 프로젝트를 찾을 수 없습니다." : language === "ar" ? "لم يتم العثور على مشاريع تطويرية." : language === "hu" ? "Nem található fejlesztési projekt." : language === "ro" ? "Nu s-a găsit niciun proiect de dezvoltare." : language === "sk" ? "Nenašiel sa žiadny vývojový projekt." : language === "bg" ? "Не беше намерен проект в разработка." : language === "hr" ? "Projekt u razvoju nije pronađen." : language === "sl" ? "Projekta v razvoju ni mogoče najti." : language === "lt" ? "Kūrimo projekto rasti nepavyko." : language === "lv" ? "Izstrādes projektu neizdevās atrast." : language === "no" ? "Ingen utviklingsprosjekter funnet." : language === "fi" ? "Kehitysprojekteja ei löytynyt." : language === "da" ? "Ingen udviklingsprojekter fundet." : language === "sv" ? "Inga utvecklingsprojekt hittades." : language === "pl" ? "Nie znaleziono projektów deweloperskich." : language === "tr" ? "Geliştirme projesi bulunamadı." : language === "ru" ? "Проектов разработки не найдено." : "No developer projects found."}</p>
                )}
              </div>
            )}
            
            {selectedDevProject && (
              <DevProjectModal 
                project={selectedDevProject} 
                isOpen={true} 
                onClose={() => setSelectedDevProject(null)} 
              />
            )}

            {activeTab !== "dev_projects" && currentLevelWorks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
                {currentLevelWorks.map((work) => (
                  <Link
                    key={work.id}
                    href={localize(`/portfolio/${work.id}`)}
                    className="group border border-black/10 rounded-2xl overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className="aspect-square bg-black/5 relative overflow-hidden">
                      {work.image_url ? (
                        <img 
                          src={work.image_url} 
                          alt="" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">🎨</div>
                      )}
                    </div>
                    <div className="p-4 md:p-8">
                      <h3 className="font-black text-base md:text-xl group-hover:text-blue-600 transition-colors">
                        {(language === "ja" || language === "zh") ? work.title_ja || work.title_en : work.title_en}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 font-bold italic">
                {activeTab === "collections" 
                  ? (language === "ja" ? "作品が見つかりません" : language === "zh" ? "未找到作品" : language === "es" ? "No se han encontrado obras" : language === "fr" ? "Aucune œuvre trouvée" : language === "de" ? "Keine Werke gefunden" : language === "it" ? "Nessuna opera trovata" : language === "pt" ? "Nenhuma obra encontrada" : language === "nl" ? "Geen werken gevonden" : language === "ko" ? "작품을 찾을 수 없습니다" : language === "ar" ? "لم يتم العثور على أعمال" : language === "hu" ? "Nem található alkotás" : language === "ro" ? "Lucrarea nu a fost găsită" : language === "sk" ? "Dielo sa nenašlo" : language === "bg" ? "Творбата не е намерена" : language === "hr" ? "Rad nije pronađen" : language === "sl" ? "Dela ni mogoče najti" : language === "lt" ? "Darbo rasti nepavyko" : language === "lv" ? "Darbu neizdevās atrast" : language === "no" ? "Ingen verk funnet" : language === "fi" ? "Teoksia ei löytynyt" : language === "da" ? "Ingen værker fundet" : language === "sv" ? "Inga verk hittades" : language === "pl" ? "Nie znaleziono prac" : language === "tr" ? "Çalışma bulunamadı" : language === "ru" ? "Работ не найдено" : "No works found")
                  : (language === "ja" ? "このアルバム内に作品が見つかりません" : language === "zh" ? "该相册中暂无作品" : language === "es" ? "No hay obras en este álbum" : language === "fr" ? "Aucune œuvre dans cet album" : language === "de" ? "Keine Werke in diesem Album" : language === "it" ? "Nessuna opera in questo album" : language === "pt" ? "Nenhuma obra neste álbum" : language === "nl" ? "Geen werken in dit album" : language === "ko" ? "이 앨범에 작품이 없습니다" : language === "ar" ? "لا توجد أعمال في هذا الألبوم" : language === "hu" ? "Ebben az albumban nem található alkotás" : language === "ro" ? "Nu s-au găsit lucrări în acest album" : language === "sk" ? "V tomto albume sa nenašli žiadne diela" : language === "bg" ? "В този албум не бяха намерени творби" : language === "hr" ? "U ovom albumu nisu pronađeni radovi" : language === "sl" ? "V tem albumu ni del" : language === "lt" ? "Šiame albume darbų nėra" : language === "lv" ? "Šajā albumā nav darbu" : language === "no" ? "Ingen verk funnet i dette albumet" : language === "fi" ? "Tästä albumista ei löytynyt teoksia" : language === "da" ? "Ingen værker fundet i dette album" : language === "sv" ? "Inga verk hittades i detta album" : language === "pl" ? "Nie znaleziono prac w tym albumie" : language === "tr" ? "Bu albümde çalışma bulunamadı" : language === "ru" ? "В этом альбоме работ нет" : "No works found in this album")
                }
              </p>
            )}
          </div>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
