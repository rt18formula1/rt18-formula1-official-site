"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "./cart-context";

type Product = {
  id: string;
  name_ja: string;
  name_en: string;
  type: "digital" | "physical" | "skill";
  price: number;
  status: "on_sale" | "sold_out" | "draft";
  image_url: string | null;
  sort_order: number;
};

const TYPE_COLORS: Record<string, string> = {
  digital: "bg-blue-100 text-blue-700",
  physical: "bg-green-100 text-green-700",
  skill: "bg-purple-100 text-purple-700",
};

const TYPE_LABELS: Record<string, string> = {
  digital: "Digital",
  physical: "Goods",
  skill: "Skill",
};

export function ShopClient() {
  const { totalCount } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const { language: lang, localize} = useLanguage();
  const [user, setUser] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (supabase) {
      supabase.auth.getUser().then(({ data }) => setUser(data.user));
    }
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!supabase) { setLoading(false); return; }
      let query: any = supabase.from("products").select("*").eq("status", "on_sale");
      if (filter !== "all") query = query.eq("type", filter);
      const { data, error } = await query.order("sort_order", { ascending: true });
      if (!error && data) setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, [filter]);

  const filters = [
    { value: "all", label: lang === "zh" ? "全部" : lang === "es" ? "Todo" : lang === "fr" ? "Tout" : lang === "de" ? "Alle" : lang === "it" ? "Tutti" : lang === "pt" ? "Todos" : lang === "nl" ? "Alle" : lang === "ko" ? "전체" : lang === "ar" ? "الكل" : lang === "hu" ? "Mind" : lang === "ro" ? "Toate" : lang === "sk" ? "Všetky" : lang === "bg" ? "Всички" : lang === "hr" ? "Sve" : lang === "sl" ? "Vse" : lang === "lt" ? "Viskas" : lang === "lv" ? "Viss" : lang === "no" ? "Alle" : lang === "fi" ? "Kaikki" : lang === "da" ? "Alle" : lang === "sv" ? "Alla" : lang === "pl" ? "Wszystkie" : lang === "tr" ? "Tümü" : lang === "ru" ? "Все" : "All", icon: "◎" },
    { value: "digital", label: lang === "zh" ? "数字商品" : lang === "es" ? "Digital" : lang === "fr" ? "Numérique" : lang === "de" ? "Digital" : lang === "it" ? "Digitale" : lang === "pt" ? "Digital" : lang === "nl" ? "Digitaal" : lang === "ko" ? "디지털" : lang === "ar" ? "رقمي" : lang === "hu" ? "Digitális" : lang === "ro" ? "Digital" : lang === "sk" ? "Digitálne" : lang === "bg" ? "Дигитални" : lang === "hr" ? "Digitalni" : lang === "sl" ? "Digitalni" : lang === "lt" ? "Skaitmeniniai" : lang === "lv" ? "Digitālie" : lang === "no" ? "Digitalt" : lang === "fi" ? "Digitaalinen" : lang === "da" ? "Digitalt" : lang === "sv" ? "Digitalt" : lang === "pl" ? "Cyfrowe" : lang === "tr" ? "Dijital" : lang === "ru" ? "Цифровые товары" : "Digital", icon: "⚡" },
    { value: "physical", label: lang === "zh" ? "周边商品" : lang === "es" ? "Productos" : lang === "fr" ? "Produits" : lang === "de" ? "Produkte" : lang === "it" ? "Prodotti" : lang === "pt" ? "Produtos" : lang === "nl" ? "Producten" : lang === "ko" ? "상품" : lang === "ar" ? "المنتجات" : lang === "hu" ? "Termékek" : lang === "ro" ? "Produse" : lang === "sk" ? "Produkty" : lang === "bg" ? "Продукти" : lang === "hr" ? "Proizvodi" : lang === "sl" ? "Izdelki" : lang === "lt" ? "Prekės" : lang === "lv" ? "Preces" : lang === "no" ? "Produkter" : lang === "fi" ? "Tuotteet" : lang === "da" ? "Produkter" : lang === "sv" ? "Produkter" : lang === "pl" ? "Produkty" : lang === "tr" ? "Ürünler" : lang === "ru" ? "Товары" : "Goods", icon: "📦" },
    { value: "skill", label: lang === "zh" ? "技能／约稿" : lang === "es" ? "Encargos" : lang === "fr" ? "Commandes" : lang === "de" ? "Aufträge" : lang === "it" ? "Commissioni" : lang === "pt" ? "Encomendas" : lang === "nl" ? "Bestellingen" : lang === "ko" ? "일러스트 의뢰" : lang === "ar" ? "طلب رسمة" : lang === "hu" ? "Illusztrációk rendelésre" : lang === "ro" ? "Ilustrații la comandă" : lang === "sk" ? "Ilustrácie na objednávku" : lang === "bg" ? "Илюстрации по поръчка" : lang === "hr" ? "Ilustracije po narudžbi" : lang === "sl" ? "Ilustracije po naročilu" : lang === "lt" ? "Iliustracijos pagal užsakymą" : lang === "lv" ? "Pasūtījuma ilustrācijas" : lang === "no" ? "Illustrasjoner på bestilling" : lang === "fi" ? "Tilauskuvitukset" : lang === "da" ? "Illustrationer på bestilling" : lang === "sv" ? "Illustrationer på beställning" : lang === "pl" ? "Ilustracje na zamówienie" : lang === "tr" ? "İllüstrasyon Siparişi" : lang === "ru" ? "Иллюстрации на заказ" : "Skill", icon: "🎨" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tight rtl:tracking-normaler mb-1">{lang === "zh" ? "商店" : lang === "es" ? "Tienda" : lang === "fr" ? "Boutique" : lang === "de" ? "Shop" : lang === "it" ? "Negozio" : lang === "pt" ? "Loja" : lang === "nl" ? "Winkel" : lang === "ko" ? "숍" : lang === "ar" ? "المتجر" : lang === "hu" ? "Bolt" : lang === "ro" ? "Magazin" : lang === "sk" ? "Obchod" : lang === "bg" ? "Магазин" : lang === "hr" ? "Trgovina" : lang === "sl" ? "Trgovina" : lang === "lt" ? "Parduotuvė" : lang === "lv" ? "Veikals" : lang === "no" ? "Butikk" : lang === "fi" ? "Kauppa" : lang === "da" ? "Butik" : lang === "sv" ? "Butik" : lang === "pl" ? "Sklep" : lang === "tr" ? "Mağaza" : lang === "ru" ? "Магазин" : "Shop"}</h1>
          <p className="text-gray-400 text-sm">{lang === "zh" ? "数字内容、周边商品与插画约稿" : lang === "es" ? "Contenido digital, productos y encargos de ilustraciones" : lang === "fr" ? "Contenu numérique, produits et commandes d’illustrations" : lang === "de" ? "Digitale Inhalte, Produkte und Illustrationsaufträge" : lang === "it" ? "Contenuti digitali, prodotti e illustrazioni su commissione" : lang === "pt" ? "Conteúdo digital, produtos e ilustrações sob encomenda" : lang === "nl" ? "Digitale inhoud, producten en illustraties op bestelling" : lang === "ko" ? "디지털 콘텐츠, 상품, 일러스트 의뢰" : lang === "ar" ? "محتوى رقمي ومنتجات وطلبات رسومات" : lang === "hu" ? "Digitális tartalom, termékek és rendelésre készült illusztrációk" : lang === "ro" ? "Conținut digital, produse și ilustrații la comandă" : lang === "sk" ? "Digitálny obsah, produkty a ilustrácie na objednávku" : lang === "bg" ? "Дигитално съдържание, продукти и илюстрации по поръчка" : lang === "hr" ? "Digitalni sadržaj, proizvodi i ilustracije po narudžbi" : lang === "sl" ? "Digitalna vsebina, izdelki in ilustracije po naročilu" : lang === "lt" ? "Skaitmeninis turinys, prekės ir iliustracijos pagal užsakymą" : lang === "lv" ? "Digitālais saturs, preces un pasūtījuma ilustrācijas" : lang === "no" ? "Digitalt innhold, produkter og illustrasjoner på bestilling" : lang === "fi" ? "Digitaalista sisältöä, tuotteita ja tilauskuvituksia" : lang === "da" ? "Digitalt indhold, produkter og illustrationer på bestilling" : lang === "sv" ? "Digitalt innehåll, produkter och illustrationer på beställning" : lang === "pl" ? "Treści cyfrowe, produkty i ilustracje na zamówienie" : lang === "tr" ? "Dijital içerik, ürünler ve illüstrasyon siparişleri" : lang === "ru" ? "Цифровой контент, товары и иллюстрации на заказ" : "Digital contents, goods & commissions"}</p>
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <Link href={localize("/shop/mypage")}
              className="flex items-center gap-1.5 px-3 py-2 border border-black/20 rounded-xl text-sm font-bold hover:border-black hover:bg-black hover:text-white transition-all">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {lang === "zh" ? "我的页面" : lang === "es" ? "Mi página" : lang === "fr" ? "Mon compte" : lang === "de" ? "Mein Konto" : lang === "it" ? "Il mio account" : lang === "pt" ? "Minha conta" : lang === "nl" ? "Mijn account" : lang === "ko" ? "마이페이지" : lang === "ar" ? "صفحتي" : lang === "hu" ? "Fiókom" : lang === "ro" ? "Contul meu" : lang === "sk" ? "Môj účet" : lang === "bg" ? "Моят акаунт" : lang === "hr" ? "Moj račun" : lang === "sl" ? "Moj račun" : lang === "lt" ? "Mano paskyra" : lang === "lv" ? "Mans konts" : lang === "no" ? "Min konto" : lang === "fi" ? "Oma tili" : lang === "da" ? "Min konto" : lang === "sv" ? "Mitt konto" : lang === "pl" ? "Moje konto" : lang === "tr" ? "Hesabım" : lang === "ru" ? "Мой аккаунт" : "My Page"}
            </Link>
          ) : (
            <Link href={localize("/shop/auth/login")}
              className="px-3 py-2 border border-black/20 rounded-xl text-sm font-bold hover:border-black transition-all">
              {lang === "zh" ? "登录" : lang === "es" ? "Iniciar sesión" : lang === "fr" ? "Se connecter" : lang === "de" ? "Anmelden" : lang === "it" ? "Accedi" : lang === "pt" ? "Entrar" : lang === "nl" ? "Inloggen" : lang === "ko" ? "로그인" : lang === "ar" ? "تسجيل الدخول" : lang === "hu" ? "Bejelentkezés" : lang === "ro" ? "Conectare" : lang === "sk" ? "Prihlásenie" : lang === "bg" ? "Вход" : lang === "hr" ? "Prijava" : lang === "sl" ? "Prijava" : lang === "lt" ? "Prisijungimas" : lang === "lv" ? "Pieteikšanās" : lang === "no" ? "Logg inn" : lang === "fi" ? "Kirjaudu sisään" : lang === "da" ? "Log ind" : lang === "sv" ? "Logga in" : lang === "pl" ? "Zaloguj się" : lang === "tr" ? "Giriş Yap" : lang === "ru" ? "Вход" : "Login"}
            </Link>
          )}
          <Link href={localize("/shop/cart")}
            className="relative flex items-center gap-1.5 px-3 py-2 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-900 transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {lang === "zh" ? "购物车" : lang === "es" ? "Carrito" : lang === "fr" ? "Panier" : lang === "de" ? "Warenkorb" : lang === "it" ? "Carrello" : lang === "pt" ? "Carrinho" : lang === "nl" ? "Winkelwagen" : lang === "ko" ? "장바구니" : lang === "ar" ? "سلة التسوق" : lang === "hu" ? "Kosár" : lang === "ro" ? "Coș" : lang === "sk" ? "Košík" : lang === "bg" ? "Количка" : lang === "hr" ? "Košarica" : lang === "sl" ? "Košarica" : lang === "lt" ? "Krepšelis" : lang === "lv" ? "Grozs" : lang === "no" ? "Handlevogn" : lang === "fi" ? "Ostoskori" : lang === "da" ? "Indkøbskurv" : lang === "sv" ? "Kundvagn" : lang === "pl" ? "Koszyk" : lang === "tr" ? "Sepet" : lang === "ru" ? "Корзина" : "Cart"}
            {mounted && totalCount > 0 && (
              <span className="absolute -top-1.5 -end-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center">
                {totalCount > 9 ? "9+" : totalCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Commission Banner */}
      <Link href={localize("/shop/commission")}
        className="flex items-center justify-between mb-8 bg-black text-white rounded-2xl px-6 py-4 hover:bg-gray-900 transition-colors group">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-0.5">{lang === "zh" ? "插画约稿" : lang === "es" ? "Encargo de ilustración" : lang === "fr" ? "Commande d’illustration" : lang === "de" ? "Illustrationsauftrag" : lang === "it" ? "Illustrazione su commissione" : lang === "pt" ? "Ilustração sob encomenda" : lang === "nl" ? "Illustratie op bestelling" : lang === "ko" ? "일러스트 의뢰" : lang === "ar" ? "طلب رسمة" : lang === "hu" ? "Illusztráció rendelésre" : lang === "ro" ? "Ilustrație la comandă" : lang === "sk" ? "Ilustrácia na objednávku" : lang === "bg" ? "Илюстрация по поръчка" : lang === "hr" ? "Ilustracija po narudžbi" : lang === "sl" ? "Ilustracija po naročilu" : lang === "lt" ? "Iliustracija pagal užsakymą" : lang === "lv" ? "Pasūtījuma ilustrācija" : lang === "no" ? "Illustrasjon på bestilling" : lang === "fi" ? "Tilauskuvitus" : lang === "da" ? "Illustration på bestilling" : lang === "sv" ? "Illustration på beställning" : lang === "pl" ? "Ilustracja na zamówienie" : lang === "tr" ? "İllüstrasyon Siparişi" : lang === "ru" ? "Иллюстрация на заказ" : "Illustration Commission"}</p>
          <h2 className="text-base font-black">{lang === "zh" ? "委托原创插画 →" : lang === "es" ? "Encargar una ilustración original →" : lang === "fr" ? "Commander une illustration originale →" : lang === "de" ? "Original-Illustration beauftragen →" : lang === "it" ? "Commissiona un’illustrazione originale →" : lang === "pt" ? "Encomende uma ilustração original →" : lang === "nl" ? "Bestel een originele illustratie →" : lang === "ko" ? "오리지널 일러스트 의뢰하기 →" : lang === "ar" ? "طلب رسمة أصلية ←" : lang === "hu" ? "Rendelj egyedi illusztrációt →" : lang === "ro" ? "Comandă o ilustrație personalizată →" : lang === "sk" ? "Objednaj si ilustráciu na mieru →" : lang === "bg" ? "Поръчай илюстрация по мярка →" : lang === "hr" ? "Naruči ilustraciju po mjeri →" : lang === "sl" ? "Naroči ilustracijo po meri →" : lang === "lt" ? "Užsakyti individualią iliustraciją →" : lang === "lv" ? "Pasūtīt individuālu ilustrāciju →" : lang === "no" ? "Bestill en original illustrasjon →" : lang === "fi" ? "Tilaa alkuperäinen kuvitus →" : lang === "da" ? "Bestil en original illustration →" : lang === "sv" ? "Beställ en originalillustration →" : lang === "pl" ? "Zamów oryginalną ilustrację →" : lang === "tr" ? "Özel İllüstrasyon Sipariş Et →" : lang === "ru" ? "Заказать оригинальную иллюстрацию →" : "Order Original Illustration →"}</h2>
        </div>
        <span className="text-2xl group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">🏎️</span>
      </Link>

      {/* Filters */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {filters.map((f) => (
          <button key={f.value} onClick={() => setFilter(f.value)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold border transition-all ${
              filter === f.value
                ? "bg-black text-white border-black shadow-md"
                : "bg-white text-black border-black/15 hover:border-black/40"
            }`}>
            <span className="text-base leading-none">{f.icon}</span>
            {f.label}
          </button>
        ))}
      </div>

      {/* Products */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-100 rounded-2xl aspect-square mb-3" />
              <div className="bg-gray-100 h-4 rounded mb-2" />
              <div className="bg-gray-100 h-3 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-4xl mb-4">🏁</p>
          <p className="font-bold text-lg mb-2">{lang === "zh" ? "即将上架" : lang === "es" ? "Próximamente" : lang === "fr" ? "Bientôt disponible" : lang === "de" ? "Demnächst verfügbar" : lang === "it" ? "Prossimamente" : lang === "pt" ? "Em breve" : lang === "nl" ? "Binnenkort" : lang === "ko" ? "곧 공개" : lang === "ar" ? "قريبًا" : lang === "hu" ? "Hamarosan" : lang === "ro" ? "În curând" : lang === "sk" ? "Už čoskoro" : lang === "bg" ? "Очаквайте скоро" : lang === "hr" ? "Uskoro" : lang === "sl" ? "Kmalu" : lang === "lt" ? "Netrukus" : lang === "lv" ? "Drīzumā" : lang === "no" ? "Kommer snart" : lang === "fi" ? "Tulossa pian" : lang === "da" ? "Kommer snart" : lang === "sv" ? "Kommer snart" : lang === "pl" ? "Wkrótce w sprzedaży" : lang === "tr" ? "Yakında satışta" : lang === "ru" ? "Скоро в продаже" : "Coming soon"}</p>
          <p className="text-sm">{lang === "zh" ? "商品即将上架，敬请期待。" : lang === "es" ? "Los productos estarán disponibles pronto." : lang === "fr" ? "Les produits seront bientôt disponibles." : lang === "de" ? "Die Produkte werden bald verfügbar sein." : lang === "it" ? "I prodotti saranno presto disponibili." : lang === "pt" ? "Os produtos estarão disponíveis em breve." : lang === "nl" ? "Producten zijn binnenkort beschikbaar." : lang === "ko" ? "상품은 곧 공개될 예정입니다." : lang === "ar" ? "ستتوفر المنتجات قريبًا." : lang === "hu" ? "A termékek hamarosan érkeznek." : lang === "ro" ? "Produsele vor fi disponibile în curând." : lang === "sk" ? "Produkty budú dostupné už čoskoro." : lang === "bg" ? "Продуктите ще бъдат налични скоро." : lang === "hr" ? "Proizvodi će uskoro biti dostupni." : lang === "sl" ? "Izdelki bodo kmalu na voljo." : lang === "lt" ? "Prekės netrukus bus prieinamos." : lang === "lv" ? "Preces drīz būs pieejamas." : lang === "no" ? "Produkter kommer snart." : lang === "fi" ? "Tuotteet tulevat pian saataville." : lang === "da" ? "Produkterne bliver snart tilgængelige." : lang === "sv" ? "Produkterna kommer snart att finnas tillgängliga." : lang === "pl" ? "Produkty będą wkrótce dostępne." : lang === "tr" ? "Ürünler yakında satışa sunulacak." : lang === "ru" ? "Товары скоро появятся в продаже." : "Products will be available soon."}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <Link key={product.id} href={localize(`/shop/${product.id}`)} className="group">
              <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-3 border border-black/5">
                {product.image_url ? (
                  <img src={product.image_url} alt={(lang === "ja" || lang === "zh") ? product.name_ja : product.name_en}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs font-black">
                    {(product.type || "item").toUpperCase()}
                  </div>
                )}
                <span className={`absolute top-2 start-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${TYPE_COLORS[product.type] || "bg-gray-100 text-gray-700"}`}>
                  {lang === "zh" ? ({ digital: "数字商品", physical: "周边商品", skill: "技能／约稿" } as Record<string, string>)[product.type] || product.type : lang === "es" ? ({ digital: "Digital", physical: "Productos", skill: "Encargos" } as Record<string, string>)[product.type] || product.type : lang === "fr" ? ({ digital: "Numérique", physical: "Produits", skill: "Commandes" } as Record<string, string>)[product.type] || product.type : lang === "de" ? ({ digital: "Digital", physical: "Produkte", skill: "Aufträge" } as Record<string, string>)[product.type] || product.type : lang === "it" ? ({ digital: "Digitale", physical: "Prodotti", skill: "Commissioni" } as Record<string, string>)[product.type] || product.type : lang === "pt" ? ({ digital: "Digital", physical: "Produtos", skill: "Encomendas" } as Record<string, string>)[product.type] || product.type : lang === "nl" ? ({ digital: "Digitaal", physical: "Producten", skill: "Bestellingen" } as Record<string, string>)[product.type] || product.type: lang === "ko" ? ({ digital: "디지털", physical: "상품", skill: "일러스트 의뢰" } as Record<string, string>)[product.type] || product.type : lang === "ar" ? ({ digital: "رقمي", physical: "منتجات", skill: "طلب رسمة" } as Record<string, string>)[product.type] || product.type : lang === "hu" ? ({ digital: "Digitális", physical: "Termékek", skill: "Illusztrációk rendelésre" } as Record<string, string>)[product.type] || product.type : lang === "ro" ? ({ digital: "Digital", physical: "Produse", skill: "Ilustrații la comandă" } as Record<string, string>)[product.type] || product.type : lang === "sk" ? ({ digital: "Digitálne", physical: "Produkty", skill: "Ilustrácie na objednávku" } as Record<string, string>)[product.type] || product.type : lang === "bg" ? ({ digital: "Дигитални", physical: "Продукти", skill: "Илюстрации по поръчка" } as Record<string, string>)[product.type] || product.type : lang === "hr" ? ({ digital: "Digitalni", physical: "Proizvodi", skill: "Ilustracije po narudžbi" } as Record<string, string>)[product.type] || product.type : lang === "sl" ? ({ digital: "Digitalni", physical: "Izdelki", skill: "Ilustracije po naročilu" } as Record<string, string>)[product.type] || product.type : lang === "lt" ? ({ digital: "Skaitmeniniai", physical: "Prekės", skill: "Iliustracijos pagal užsakymą" } as Record<string, string>)[product.type] || product.type : lang === "lv" ? ({ digital: "Digitālie", physical: "Preces", skill: "Pasūtījuma ilustrācijas" } as Record<string, string>)[product.type] || product.type : lang === "no" ? ({ digital: "Digitalt", physical: "Produkter", skill: "Illustrasjoner på bestilling" } as Record<string, string>)[product.type] || product.type : lang === "fi" ? ({ digital: "Digitaalinen", physical: "Tuotteet", skill: "Tilauskuvitukset" } as Record<string, string>)[product.type] : lang === "da" ? ({ digital: "Digitalt", physical: "Produkter", skill: "Illustrationer på bestilling" } as Record<string, string>)[product.type] || product.type : lang === "sv" ? ({ digital: "Digitalt", physical: "Produkter", skill: "Illustrationer på beställning" } as Record<string, string>)[product.type] || product.type : lang === "pl" ? ({ digital: "Cyfrowe", physical: "Produkty", skill: "Ilustracje na zamówienie" } as Record<string, string>)[product.type] || product.type : lang === "tr" ? ({ digital: "Dijital", physical: "Ürünler", skill: "İllüstrasyon Siparişi" } as Record<string, string>)[product.type] || product.type : lang === "ru" ? ({ digital: "Цифровые товары", physical: "Товары", skill: "Иллюстрации на заказ" } as Record<string, string>)[product.type] || product.type : TYPE_LABELS[product.type] || product.type}
                </span>
                {product.status === "sold_out" && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-black text-xs tracking-widest rtl:tracking-normal">{lang === "zh" ? "已售罄" : lang === "es" ? "AGOTADO" : lang === "fr" ? "ÉPUISÉ" : lang === "de" ? "AUSVERKAUFT" : lang === "it" ? "ESAURITO" : lang === "pt" ? "ESGOTADO" : lang === "nl" ? "UITVERKOCHT" : lang === "ko" ? "품절" : lang === "ar" ? "نفدت الكمية" : lang === "hu" ? "ELFOGYOTT" : lang === "ro" ? "EPUIZAT" : lang === "sk" ? "VYPREDANÉ" : lang === "bg" ? "ИЗЧЕРПАНО" : lang === "hr" ? "RASPRODANO" : lang === "sl" ? "RAZPRODANO" : lang === "lt" ? "IŠPARDUOTA" : lang === "lv" ? "IZPĀRDOTS" : lang === "no" ? "UTSOLGT" : lang === "fi" ? "LOPPUUNMYYTY" : lang === "da" ? "UDSOLGT" : lang === "sv" ? "UTSÅLT" : lang === "pl" ? "WYPRZEDANE" : lang === "tr" ? "TÜKENDİ" : lang === "ru" ? "ПРОДАНО" : "SOLD OUT"}</span>
                  </div>
                )}
              </div>
              <h3 className="font-bold text-sm leading-tight mb-1 group-hover:underline line-clamp-2">
                {(lang === "ja" || lang === "zh") ? product.name_ja : product.name_en}
              </h3>
              <p className="font-black text-sm">&yen;{product.price.toLocaleString()}</p>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-16 pt-8 border-t border-black/10 text-center">
        <p className="text-sm text-gray-500 mb-3">{lang === "zh" ? "如有任何疑问，欢迎随时联系我们" : lang === "es" ? "No dudes en contactarnos si tienes alguna pregunta" : lang === "fr" ? "N’hésitez pas à nous contacter si vous avez des questions" : lang === "de" ? "Kontaktieren Sie uns gern, wenn Sie Fragen haben" : lang === "it" ? "Contattaci pure se hai domande" : lang === "pt" ? "Entre em contato se tiver dúvidas" : lang === "nl" ? "Neem gerust contact op als je vragen hebt" : lang === "ko" ? "궁금한 점이 있으면 편하게 문의해 주세요" : lang === "ar" ? "لا تتردد في التواصل معنا لأي أسئلة" : lang === "hu" ? "Ha kérdésed van, vedd fel velünk a kapcsolatot" : lang === "ro" ? "Dacă ai întrebări, contactează-ne" : lang === "sk" ? "Ak máš otázky, kontaktuj nás" : lang === "bg" ? "Ако имаш въпроси, свържи се с нас" : lang === "hr" ? "Ako imaš pitanja, kontaktiraj nas" : lang === "sl" ? "Če imaš vprašanja, nas kontaktiraj" : lang === "lt" ? "Jei turi klausimų, susisiek su mumis" : lang === "lv" ? "Ja tev ir jautājumi, sazinies ar mums" : lang === "no" ? "Ta kontakt hvis du har spørsmål" : lang === "fi" ? "Ota yhteyttä, jos sinulla on kysyttävää" : lang === "da" ? "Kontakt os, hvis du har spørgsmål" : lang === "sv" ? "Kontakta oss om du har frågor" : lang === "pl" ? "W razie pytań skontaktuj się z nami" : lang === "tr" ? "Sorularınız için bize ulaşmaktan çekinmeyin" : lang === "ru" ? "По любым вопросам обращайтесь к нам" : "Feel free to contact us with any questions"}</p>
        <Link href={localize("/shop/inquiry")}
          className="inline-block px-6 py-3 border border-black rounded-full text-sm font-bold hover:bg-black hover:text-white transition-colors">
          {lang === "zh" ? "联系我们" : lang === "es" ? "Contacto" : lang === "fr" ? "Contact" : lang === "de" ? "Kontakt" : lang === "it" ? "Contatti" : lang === "pt" ? "Contato" : lang === "nl" ? "Contact" : lang === "ko" ? "문의" : lang === "ar" ? "اتصل بنا" : lang === "hu" ? "Kapcsolat" : lang === "ro" ? "Contact" : lang === "sk" ? "Kontakt" : lang === "bg" ? "Контакт" : lang === "hr" ? "Kontakt" : lang === "sl" ? "Kontakt" : lang === "lt" ? "Kontaktai" : lang === "lv" ? "Kontakti" : lang === "no" ? "Kontakt" : lang === "fi" ? "Yhteystiedot" : lang === "da" ? "Kontakt" : lang === "sv" ? "Kontakt" : lang === "pl" ? "Kontakt" : lang === "tr" ? "İletişim" : lang === "ru" ? "Контакты" : "Contact"}
        </Link>
      </div>
    </div>
  );
}
