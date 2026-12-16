"use client";

import Link from "next/link";
import { snsLinks } from "@/lib/content";
import { useLanguage } from "@/components/providers/language-provider";

export function SiteFooter() {
  const { language, localize } = useLanguage();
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
  return (
    <footer className="bg-black text-white pt-12 md:pt-24 pb-8 md:pb-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-12 md:mb-24">
          {/* Logo & Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-black tracking-tight rtl:tracking-normaler mb-4">rt18_formula1</h3>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                {ja ? "F1ファンアート・イラストと、フォーミュラ1の最新ニュースを発信する公式サイトです。" : zh ? "发布 F1 同人插画与 Formula 1 最新新闻的官方网站。" : es ? "Sitio web oficial con fan art e ilustraciones de F1 y las últimas noticias del mundo de la Fórmula 1." : fr ? "Site officiel de fan art et d’illustrations F1, avec les dernières actualités de l’univers de la Formule 1." : de ? "Offizielle Website für F1-Fanart und Illustrationen, mit den neuesten Nachrichten aus der Welt der Formel 1." : it ? "Sito ufficiale di fan art e illustrazioni di F1, con le ultime notizie dal mondo della Formula 1." : pt ? "Site oficial de fan art e ilustrações de F1, com as últimas notícias do mundo da Fórmula 1." : nl ? "Officiële site met F1-fanart en illustraties, met het laatste nieuws uit de wereld van de Formule 1." : ko ? "F1 팬아트와 일러스트, 포뮬러 1의 최신 뉴스를 전하는 공식 사이트입니다." : ar ? "الموقع الرسمي الذي يقدم رسومات معجبي F1 والرسومات وأحدث أخبار عالم الفورمولا 1." : hu ? "A hivatalos weboldal F1-fanarttal, illusztrációkkal és a Forma–1 világának legfrissebb híreivel." : ro ? "Site-ul oficial cu fan art și ilustrații F1 și cele mai noi știri din lumea Formulei 1." : sk ? "Oficiálna stránka s fan artom a ilustráciami F1 a najnovšími správami zo sveta Formuly 1." : bg ? "Официален сайт с фен арт и илюстрации за F1 и най-новите новини от света на Формула 1." : hr ? "Službena stranica s fan artom i ilustracijama F1 i najnovijim vijestima iz svijeta Formule 1." : sl ? "Uradna stran s fan artom in ilustracijami F1 ter najnovejšimi novicami iz sveta Formule 1." : lt ? "Oficiali svetainė su F1 fanų kūryba ir iliustracijomis bei naujausiomis Formulės 1 pasaulio naujienomis." : lv ? "Oficiālā vietne ar F1 fanu mākslu un ilustrācijām, kā arī jaunākajiem Formulas 1 pasaules jaunumiem." : no ? "Den offisielle nettsiden med F1-fanart, illustrasjoner og de nyeste nyhetene fra Formel 1-verdenen." : fi ? "Virallinen verkkosivusto, jossa on F1-fanitaidetta, kuvituksia ja uusimmat uutiset Formula 1 -maailmasta." : da ? "Den officielle hjemmeside med F1-fanart, illustrationer og de seneste nyheder fra Formel 1-verdenen." : sv ? "Den officiella webbplatsen med F1-fanart, illustrationer och de senaste nyheterna från Formel 1-världen." : pl ? "Oficjalna strona z fan artami F1, ilustracjami i najnowszymi wiadomościami ze świata Formuły 1." : tr ? "Formula 1 hayran çizimlerini, illüstrasyonları ve Formula 1 dünyasından en son haberleri sunan resmî site." : ru ? "Официальный сайт с фан-артом и иллюстрациями Формулы-1, а также последними новостями из мира Формулы-1." : "Official website featuring F1 fan art, illustrations, and the latest news from the world of Formula 1."}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              {snsLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center transition-all shadow-sm hover:bg-white/15 hover:scale-110"
                  title={link.name}
                >
                  <img src={link.icon} alt={link.name} width={28} height={28}
                    className="w-7 h-7 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Items */}
          <div className="grid grid-cols-3 gap-8 md:col-span-2">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] rtl:tracking-normal text-gray-500 mb-8">{ja ? "メインメニュー" : zh ? "主菜单" : es ? "Menú principal" : fr ? "Menu principal" : de ? "Hauptmenü" : it ? "Menu principale" : pt ? "Menu principal" : nl ? "Hoofdmenu" : ko ? "메인 메뉴" : ar ? "القائمة الرئيسية" : hu ? "Főmenü" : ro ? "Meniu principal" : sk ? "Hlavné menu" : bg ? "Главно меню" : hr ? "Glavni izbornik" : sl ? "Glavni meni" : lt ? "Pagrindinis meniu" : lv ? "Galvenā izvēlne" : no ? "Hovedmeny" : fi ? "Päävalikko" : da ? "Hovedmenu" : sv ? "Huvudmeny" : pl ? "Menu główne" : tr ? "Ana Menü" : ru ? "Главное меню" : "Main Menu"}</h4>
              <ul className="space-y-5">
                <li><Link href={localize("/#top")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "ホーム" : zh ? "首页" : es ? "Inicio" : fr ? "Accueil" : de ? "Startseite" : it ? "Home" : pt ? "Início" : nl ? "Home" : ko ? "홈" : ar ? "الرئيسية" : hu ? "Főoldal" : ro ? "Acasă" : sk ? "Domov" : bg ? "Начало" : hr ? "Početna" : sl ? "Domov" : lt ? "Pradžia" : lv ? "Sākums" : no ? "Forside" : fi ? "Etusivu" : da ? "Forside" : sv ? "Startsida" : pl ? "Strona główna" : tr ? "Ana Sayfa" : ru ? "Главная" : "Home"}</Link></li>
                <li><Link href={localize("/#profile")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "プロフィール" : zh ? "个人简介" : es ? "Perfil" : fr ? "Profil" : de ? "Profil" : it ? "Profilo" : pt ? "Perfil" : nl ? "Profiel" : ko ? "프로필" : ar ? "الملف الشخصي" : hu ? "Profil" : ro ? "Profil" : sk ? "Profil" : bg ? "Профил" : hr ? "Profil" : sl ? "Profil" : lt ? "Profilis" : lv ? "Profils" : no ? "Profil" : fi ? "Profiili" : da ? "Profil" : sv ? "Profil" : pl ? "Profil" : tr ? "Profil" : ru ? "Профиль" : "Profile"}</Link></li>
                <li><Link href={localize("/news")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "ニュース" : zh ? "新闻" : es ? "Noticias" : fr ? "Actualités" : de ? "News" : it ? "Notizie" : pt ? "Notícias" : nl ? "Nieuws" : ko ? "뉴스" : ar ? "الأخبار" : hu ? "Hírek" : ro ? "Știri" : sk ? "Novinky" : bg ? "Новини" : hr ? "Vijesti" : sl ? "Novice" : lt ? "Naujienos" : lv ? "Jaunumi" : no ? "Nyheter" : fi ? "Uutiset" : da ? "Nyheder" : sv ? "Nyheter" : pl ? "Aktualności" : tr ? "Haberler" : ru ? "Новости" : "News"}</Link></li>
                <li><Link href={localize("/portfolio")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "ポートフォリオ" : zh ? "作品集" : es ? "Portafolio" : fr ? "Portfolio" : de ? "Portfolio" : it ? "Portfolio" : pt ? "Portfólio" : nl ? "Portfolio" : ko ? "포트폴리오" : ar ? "معرض الأعمال" : hu ? "Portfólió" : ro ? "Portofoliu" : sk ? "Portfólio" : bg ? "Портфолио" : hr ? "Portfelj" : sl ? "Portfelj" : lt ? "Portfelis" : lv ? "Portfelis" : no ? "Portfolio" : fi ? "Portfolio" : da ? "Portfolio" : sv ? "Portfolio" : pl ? "Portfolio" : tr ? "Portföy" : ru ? "Портфолио" : "Portfolio"}</Link></li>
                <li><Link href={localize("/calendar")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "カレンダー" : zh ? "日历" : es ? "Calendario" : fr ? "Calendrier" : de ? "Kalender" : it ? "Calendario" : pt ? "Calendário" : nl ? "Kalender" : ko ? "캘린더" : ar ? "التقويم" : hu ? "Naptár" : ro ? "Calendar" : sk ? "Kalendár" : bg ? "Календар" : hr ? "Kalendar" : sl ? "Koledar" : lt ? "Kalendorius" : lv ? "Kalendārs" : no ? "Kalender" : fi ? "Kalenteri" : da ? "Kalender" : sv ? "Kalender" : pl ? "Kalendarz" : tr ? "Takvim" : ru ? "Календарь" : "Calendar"}</Link></li>
                <li><Link href={localize("/f1-database")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">F1 DB</Link></li>
                <li><Link href={localize("/f1-database?tab=sns-post")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">SNS Post</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] rtl:tracking-normal text-gray-500 mb-8">{ja ? "ショップ" : zh ? "商店" : es ? "Tienda" : fr ? "Boutique" : de ? "Shop" : it ? "Negozio" : pt ? "Loja" : nl ? "Winkel" : ko ? "숍" : ar ? "المتجر" : hu ? "Bolt" : ro ? "Magazin" : sk ? "Obchod" : bg ? "Магазин" : hr ? "Trgovina" : sl ? "Trgovina" : lt ? "Parduotuvė" : lv ? "Veikals" : no ? "Butikk" : fi ? "Kauppa" : da ? "Butik" : sv ? "Butik" : pl ? "Sklep" : tr ? "Mağaza" : ru ? "Магазин" : "Shop"}</h4>
              <ul className="space-y-5">
                <li><Link href={localize("/shop")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "すべての商品" : zh ? "全部商品" : es ? "Todos los productos" : fr ? "Tous les produits" : de ? "Alle Produkte" : it ? "Tutti i prodotti" : pt ? "Todos os produtos" : nl ? "Alle producten" : ko ? "모든 상품" : ar ? "جميع المنتجات" : hu ? "Minden termék" : ro ? "Toate produsele" : sk ? "Všetky produkty" : bg ? "Всички продукти" : hr ? "Svi proizvodi" : sl ? "Vsi izdelki" : lt ? "Visos prekės" : lv ? "Visas preces" : no ? "Alle produkter" : fi ? "Kaikki tuotteet" : da ? "Alle produkter" : sv ? "Alla produkter" : pl ? "Wszystkie produkty" : tr ? "Tüm Ürünler" : ru ? "Все товары" : "All Products"}</Link></li>
                <li><Link href={localize("/shop?type=digital")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "デジタル" : zh ? "数字商品" : es ? "Digital" : fr ? "Numérique" : de ? "Digital" : it ? "Digitale" : pt ? "Digital" : nl ? "Digitaal" : ko ? "디지털" : ar ? "رقمي" : hu ? "Digitális" : ro ? "Digital" : sk ? "Digitálne" : bg ? "Дигитални" : hr ? "Digitalni" : sl ? "Digitalni" : lt ? "Skaitmeniniai" : lv ? "Digitālie" : no ? "Digitalt" : fi ? "Digitaalinen" : da ? "Digitalt" : sv ? "Digitalt" : pl ? "Cyfrowe" : tr ? "Dijital" : ru ? "Цифровые товары" : "Digital"}</Link></li>
                <li><Link href={localize("/shop?type=physical")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "グッズ" : zh ? "周边商品" : es ? "Productos" : fr ? "Produits" : de ? "Produkte" : it ? "Prodotti" : pt ? "Produtos" : nl ? "Producten" : ko ? "상품" : ar ? "المنتجات" : hu ? "Termékek" : ro ? "Produse" : sk ? "Produkty" : bg ? "Продукти" : hr ? "Proizvodi" : sl ? "Izdelki" : lt ? "Prekės" : lv ? "Preces" : no ? "Produkter" : fi ? "Tuotteet" : da ? "Produkter" : sv ? "Produkter" : pl ? "Produkty" : tr ? "Ürünler" : ru ? "Товары" : "Goods"}</Link></li>
                <li><Link href={localize("/shop/commission")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "コミッション" : zh ? "约稿委托" : es ? "Encargos" : fr ? "Commandes d’illustrations" : de ? "Illustrationsaufträge" : it ? "Illustrazioni su commissione" : pt ? "Ilustrações sob encomenda" : nl ? "Illustraties op bestelling" : ko ? "일러스트 의뢰" : ar ? "طلب رسمة" : hu ? "Illusztráció rendelésre" : ro ? "Ilustrație la comandă" : sk ? "Ilustrácia na objednávku" : bg ? "Илюстрация по поръчка" : hr ? "Ilustracija po narudžbi" : sl ? "Ilustracija po naročilu" : lt ? "Iliustracija pagal užsakymą" : lv ? "Pasūtījuma ilustrācija" : no ? "Illustrasjon på bestilling" : fi ? "Tilauskuvitus" : da ? "Illustration på bestilling" : sv ? "Illustration på beställning" : pl ? "Ilustracja na zamówienie" : tr ? "İllüstrasyon siparişi" : ru ? "Заказ иллюстрации" : "Commission"}</Link></li>
                <li><Link href={localize("/shop/mypage")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "マイページ" : zh ? "我的页面" : es ? "Mi página" : fr ? "Mon compte" : de ? "Mein Konto" : it ? "Il mio account" : pt ? "Minha conta" : nl ? "Mijn account" : ko ? "마이페이지" : ar ? "صفحتي" : hu ? "Fiókom" : ro ? "Contul meu" : sk ? "Môj účet" : bg ? "Моят акаунт" : hr ? "Moj račun" : sl ? "Moj račun" : lt ? "Mano paskyra" : lv ? "Mans konts" : no ? "Min konto" : fi ? "Oma tili" : da ? "Min konto" : sv ? "Mitt konto" : pl ? "Moje konto" : tr ? "Hesabım" : ru ? "Мой аккаунт" : "My Page"}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] rtl:tracking-normal text-gray-500 mb-8">{ja ? "お問い合わせ" : zh ? "联系我们" : es ? "Consultas" : fr ? "Demandes" : de ? "Anfragen" : it ? "Richieste" : pt ? "Solicitações" : nl ? "Aanvragen" : ko ? "문의" : ar ? "اتصل بنا" : hu ? "Kapcsolat" : ro ? "Contact" : sk ? "Kontakt" : bg ? "Контакт" : hr ? "Kontakt" : sl ? "Kontakt" : lt ? "Kontaktai" : lv ? "Kontakti" : no ? "Kontakt" : fi ? "Yhteystiedot" : da ? "Kontakt" : sv ? "Kontakt" : pl ? "Kontakt" : tr ? "İletişim" : ru ? "Обращения" : "Inquiries"}</h4>
              <ul className="space-y-5">
                <li><Link href={localize("/shop/inquiry")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "お問い合わせ" : zh ? "联系我们" : es ? "Contacto" : fr ? "Contact" : de ? "Kontakt" : it ? "Contatti" : pt ? "Contato" : nl ? "Contact" : ko ? "문의" : ar ? "اتصل بنا" : hu ? "Kapcsolat" : ro ? "Contact" : sk ? "Kontakt" : bg ? "Контакт" : hr ? "Kontakt" : sl ? "Kontakt" : lt ? "Kontaktai" : lv ? "Kontakti" : no ? "Kontakt" : fi ? "Yhteystiedot" : da ? "Kontakt" : sv ? "Kontakt" : pl ? "Kontakt" : tr ? "İletişim" : ru ? "Контакты" : "Contact"}</Link></li>
                <li><a href="mailto:contact@meteora-cs.com" className="text-sm font-bold text-gray-300 hover:text-white transition-colors break-all">contact@meteora-cs.com</a></li>
                <li><Link href={localize("/#request")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "リクエスト" : zh ? "约稿" : es ? "Encargos" : fr ? "Commandes d’illustrations" : de ? "Illustrationsaufträge" : it ? "Illustrazioni su commissione" : pt ? "Ilustrações sob encomenda" : nl ? "Illustraties op bestelling" : ko ? "의뢰" : ar ? "الطلبات" : hu ? "Rendelés" : ro ? "Comandă" : sk ? "Objednávka" : bg ? "Поръчка" : hr ? "Narudžba" : sl ? "Naročilo" : lt ? "Užsakymas" : lv ? "Pasūtījums" : no ? "Bestilling" : fi ? "Tilaus" : da ? "Bestilling" : sv ? "Beställning" : pl ? "Zamówienie" : tr ? "Sipariş" : ru ? "Заказ" : "Request"}</Link></li>
                <li><a href="https://forms.gle/sCnwiNJ5gkLLt9Bn8" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "フィードバック" : zh ? "反馈" : es ? "Comentarios" : fr ? "Commentaires" : de ? "Feedback" : it ? "Feedback" : pt ? "Feedback" : nl ? "Feedback" : ko ? "피드백" : ar ? "الملاحظات" : hu ? "Vélemények" : ro ? "Recenzii" : sk ? "Recenzie" : bg ? "Отзиви" : hr ? "Recenzije" : sl ? "Ocene" : lt ? "Įvertinimai" : lv ? "Atsauksmes" : no ? "Anmeldelser" : fi ? "Arvostelut" : da ? "Anmeldelser" : sv ? "Recensioner" : pl ? "Opinie" : tr ? "Geri Bildirim" : ru ? "Обратная связь" : "Feedback"}</a></li>
                <li><Link href={localize("/cookie-privacy-policy")} className="text-sm font-bold text-gray-300 hover:text-white transition-colors">{ja ? "プライバシーポリシー" : zh ? "隐私政策" : es ? "Política de privacidad" : fr ? "Politique de confidentialité" : de ? "Datenschutzerklärung" : it ? "Informativa sulla privacy" : pt ? "Política de privacidade" : nl ? "Privacybeleid" : ko ? "개인정보처리방침" : ar ? "سياسة الخصوصية" : hu ? "Adatvédelmi nyilatkozat" : ro ? "Politica de confidențialitate" : sk ? "Zásady ochrany osobných údajov" : bg ? "Политика за поверителност" : hr ? "Pravila o privatnosti" : sl ? "Pravila o zasebnosti" : lt ? "Privatumo politika" : lv ? "Privātuma politika" : no ? "Personvernerklæring" : fi ? "Tietosuojakäytäntö" : da ? "Privatlivspolitik" : sv ? "Integritetspolicy" : pl ? "Polityka prywatności" : tr ? "Gizlilik Politikası" : ru ? "Политика конфиденциальности" : "Privacy Policy"}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 space-y-6">
          {/* SNS text row */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {snsLinks.map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-600 hover:text-white transition-colors">
                {link.name}
              </a>
            ))}
          </div>
          {/* Bottom row */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs font-bold text-gray-500">
              &copy; {new Date().getFullYear()} rt18_formula1. All rights reserved.
            </p>
            <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-500">
              <Link href={localize("/cookie-privacy-policy")} className="hover:text-white transition-colors">{ja ? "プライバシーポリシー" : zh ? "隐私政策" : es ? "Política de privacidad" : fr ? "Politique de confidentialité" : de ? "Datenschutzerklärung" : it ? "Informativa sulla privacy" : pt ? "Política de privacidade" : nl ? "Privacybeleid" : ko ? "개인정보처리방침" : ar ? "سياسة الخصوصية" : hu ? "Adatvédelmi nyilatkozat" : ro ? "Politica de confidențialitate" : sk ? "Zásady ochrany osobných údajov" : bg ? "Политика за поверителност" : hr ? "Pravila o privatnosti" : sl ? "Pravila o zasebnosti" : lt ? "Privatumo politika" : lv ? "Privātuma politika" : no ? "Personvernerklæring" : fi ? "Tietosuojakäytäntö" : da ? "Privatlivspolitik" : sv ? "Integritetspolicy" : pl ? "Polityka prywatności" : tr ? "Gizlilik Politikası" : ru ? "Политика конфиденциальности" : "Privacy Policy"}</Link>
              <span className="opacity-20">|</span>
              <Link href={localize("/admin")} className="hover:text-white transition-colors">{ja ? "管理者アクセス" : zh ? "管理员入口" : es ? "Acceso de administrador" : fr ? "Accès administrateur" : de ? "Admin-Zugang" : it ? "Accesso amministratore" : pt ? "Acesso do administrador" : nl ? "Beheerdersingang" : ko ? "관리자 입장" : ar ? "دخول المسؤول" : hu ? "Adminisztrátori bejelentkezés" : ro ? "Conectare administrator" : sk ? "Prihlásenie správcu" : bg ? "Вход за администратор" : hr ? "Prijava za administratora" : sl ? "Prijava za skrbnika" : lt ? "Administratoriaus prisijungimas" : lv ? "Administratora pieteikšanās" : no ? "Administratorinnlogging" : fi ? "Ylläpitäjän kirjautuminen" : da ? "Administratoradgang" : sv ? "Administratörsåtkomst" : pl ? "Dostęp administratora" : tr ? "Yönetici Girişi" : ru ? "Доступ администратора" : "Admin Access"}</Link>
              <span className="opacity-20">|</span>
              <span>{ja ? "日本拠点" : zh ? "位于日本" : es ? "Con sede en Japón" : fr ? "Basé au Japon" : de ? "Mit Sitz in Japan" : it ? "Con sede in Giappone" : pt ? "Com sede no Japão" : nl ? "Gevestigd in Japan" : ko ? "일본을 거점으로 활동" : ar ? "مقره في اليابان" : hu ? "Székhely: Japán" : ro ? "Sediu: Japonia" : sk ? "Sídlo: Japonsko" : bg ? "Базиран в Япония" : hr ? "Sa sjedištem u Japanu" : sl ? "S sedežem na Japonskem" : lt ? "Įsikūrę Japonijoje" : lv ? "Bāzēts Japānā" : no ? "Basert i Japan" : fi ? "Toimipaikka Japanissa" : da ? "Base i Japan" : sv ? "Bas i Japan" : pl ? "Siedziba w Japonii" : tr ? "Japonya merkezli" : ru ? "Базируется в Японии" : "Based in Japan"}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}