import { getPortfolioById, getAdjacentPortfolio } from "@/lib/supabase-queries";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShareButtons } from "@/components/share-buttons";
import type { Language } from "@/lib/i18n";

export async function PortfolioDetailWithLanguage({ id, language }: { id: string; language: Language }) {
  const prefix = language === "ja" ? "" : `/${language}`;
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
  const item = await getPortfolioById(id);

  if (!item) {
    notFound();
  }

  const { prev, next } = await getAdjacentPortfolio(item.sort_order);

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-12">
          <Link href={`${prefix}/portfolio`} className="text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 hover:text-black transition-colors flex items-center gap-2 group">
            <span className="inline-block group-hover:-translate-x-1 rtl:group-hover:translate-x-1 rtl:-scale-x-100 transition-transform">←</span> {ja ? "ポートフォリオに戻る" : zh ? "返回作品集" : es ? "Volver al portafolio" : fr ? "Retour au portfolio" : de ? "Zurück zum Portfolio" : it ? "Torna al portfolio" : pt ? "Voltar ao portfólio" : nl ? "Terug naar portfolio" : ko ? "포트폴리오로 돌아가기" : ar ? "العودة إلى معرض الأعمال" : hu ? "Vissza a portfólióhoz" : ro ? "Înapoi la portofoliu" : sk ? "Späť na portfólio" : bg ? "Назад към портфолиото" : hr ? "Natrag na portfelj" : sl ? "Nazaj na portfelj" : lt ? "Atgal į portfelį" : lv ? "Atpakaļ uz portfeli" : no ? "Tilbake til portfolioen" : fi ? "Takaisin portfolioon" : da ? "Tilbage til portfolien" : sv ? "Tillbaka till portfolion" : pl ? "Wróć do portfolio" : tr ? "Portföye Dön" : ru ? "Назад к портфолио" : "Back to Portfolio"}
          </Link>
        </div>

        <div className="space-y-12 mb-20">
          {item.image_url ? (
            <div className="rounded-3xl overflow-hidden border border-black/10 bg-black/5 shadow-2xl">
              <img src={item.image_url} alt={(ja || zh) ? item.title_ja || item.title_en : item.title_en} className="w-full h-auto" />
            </div>
          ) : (
            <div className="aspect-square bg-black/5 rounded-3xl flex items-center justify-center text-8xl">
              🎨
            </div>
          )}

          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight rtl:tracking-normaler leading-tight">{(ja || zh) ? item.title_ja || item.title_en : item.title_en}</h1>
            {((ja || zh) ? item.body_ja || item.body_en : item.body_en) && (
              <div className="prose prose-xl max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed font-medium">
                {(ja || zh) ? item.body_ja || item.body_en : item.body_en}
              </div>
            )}
          </div>
        </div>

        {/* Share Section */}
        <ShareButtons title={(ja || zh) ? item.title_ja || item.title_en : item.title_en} />

        {/* Navigation */}
        <div className="border-t border-black/10 pt-12 flex flex-col md:flex-row gap-8 justify-between items-center mb-12">
          {prev ? (
            <Link href={`${prefix}/portfolio/${prev.id}`} className="group flex-1 flex items-center gap-4 text-start w-full">
              <div className="text-4xl font-light text-gray-300 group-hover:text-black transition-colors rtl:-scale-x-100">←</div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400 mb-1">{ja ? "前の作品" : zh ? "上一件作品" : es ? "Anterior" : fr ? "Précédent" : de ? "Vorheriges" : it ? "Precedente" : pt ? "Anterior" : nl ? "Vorige" : ko ? "이전" : ar ? "السابق" : hu ? "Előző" : ro ? "Anterior" : sk ? "Predchádzajúce" : bg ? "Предишна" : hr ? "Prethodni" : sl ? "Prejšnje" : lt ? "Ankstesnis" : lv ? "Iepriekšējais" : no ? "Forrige" : fi ? "Edellinen" : da ? "Forrige" : sv ? "Föregående" : pl ? "Poprzednia" : tr ? "Önceki" : ru ? "Назад" : "Previous"}</p>
                <p className="font-bold line-clamp-1">{(ja || zh) ? prev.title_ja || prev.title_en : prev.title_en}</p>
              </div>
            </Link>
          ) : <div className="flex-1" />}

          {next ? (
            <Link href={`${prefix}/portfolio/${next.id}`} className="group flex-1 flex items-center gap-4 text-end justify-end w-full">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] rtl:tracking-normal text-gray-400 mb-1">{ja ? "次の作品" : zh ? "下一件作品" : es ? "Siguiente" : fr ? "Suivant" : de ? "Nächstes" : it ? "Successiva" : pt ? "Próxima" : nl ? "Volgende" : ko ? "다음" : ar ? "التالي" : hu ? "Következő" : ro ? "Următor" : sk ? "Nasledujúce" : bg ? "Следваща" : hr ? "Sljedeći" : sl ? "Naslednje" : lt ? "Kitas" : lv ? "Nākamais" : no ? "Neste" : fi ? "Seuraava" : da ? "Næste" : sv ? "Nästa" : pl ? "Następna" : tr ? "Sonraki" : ru ? "Далее" : "Next"}</p>
                <p className="font-bold line-clamp-1">{(ja || zh) ? next.title_ja || next.title_en : next.title_en}</p>
              </div>
              <div className="text-4xl font-light text-gray-300 group-hover:text-black transition-colors rtl:-scale-x-100">→</div>
            </Link>
          ) : <div className="flex-1" />}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

