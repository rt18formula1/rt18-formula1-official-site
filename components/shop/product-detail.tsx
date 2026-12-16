"use client";
import { useState, useEffect } from "react";
import { useCart } from "./cart-context";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";

type Product = {
  id: string;
  name_ja: string;
  name_en: string;
  description_ja: string;
  description_en: string;
  type: "digital" | "physical" | "skill";
  price: number;
  stock: number | null;
  status: "on_sale" | "sold_out" | "draft";
  image_url: string | null;
};

const TYPE_LABELS: Record<string, string> = {
  digital: "Digital Content",
  physical: "Physical Good",
  skill: "Skill / Commission",
};

export function ProductDetail({ product }: { product: Product }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);
  const { language: lang, localize} = useLanguage();

  useEffect(() => {
  }, []);

  const inCart = items.some(i => i.id === product.id);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const name = (lang === "ja" || lang === "zh") ? product.name_ja : product.name_en;
  const description = (lang === "ja" || lang === "zh") ? product.description_ja : product.description_en;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm text-gray-400">
        <Link href={localize("/shop")} className="hover:text-black transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-black font-medium truncate max-w-[200px]">{name}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Left: Image */}
        <div className="flex-1">
          <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden border border-black/5 shadow-sm">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300 font-black text-4xl">
                {(product.type || "item").toUpperCase()}
              </div>
            )}
          </div>
        </div>

        {/* Right: Info */}
        <div className="w-full md:w-[400px] flex flex-col">
          {/* Type badge + lang toggle */}
          <div className="flex items-center justify-between mb-4">
            <span className="inline-block px-3 py-1 bg-black/5 rounded-full text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-500">
              {TYPE_LABELS[product.type || "digital"]}
            </span>
            <LanguageSwitcher />
          </div>

          <div className="mb-6">
            <h1 className="text-3xl font-black tracking-tight rtl:tracking-normaler leading-tight mb-3">
              {name}
            </h1>
            <p className="text-2xl font-black">
              &yen;{product.price.toLocaleString()}
            </p>
            {product.stock !== null && product.stock <= 5 && product.stock > 0 && (
              <p className="text-xs font-bold text-orange-500 mt-2">
                {lang === "ja" ? `残り${product.stock}点` : lang === "zh" ? `仅剩 ${product.stock} 件` : lang === "es" ? `Solo quedan ${product.stock}` : lang === "fr" ? `Plus que ${product.stock} en stock` : lang === "de" ? `Nur noch ${product.stock} auf Lager` : lang === "it" ? `Solo ${product.stock} rimasti in magazzino` : lang === "pt" ? `Restam apenas ${product.stock} em estoque` : lang === "nl" ? `Nog slechts ${product.stock} op voorraad` : lang === "ko" ? `재고 ${product.stock}개 남음` : lang === "ar" ? `تبقّى ${product.stock} في المخزون` : lang === "hu" ? `Már csak ${product.stock} db van raktáron` : lang === "ro" ? `Doar ${product.stock} bucăți rămase în stoc` : lang === "sk" ? `Na sklade zostáva len ${product.stock} ks` : lang === "bg" ? `Остават само ${product.stock} бр. в наличност` : lang === "hr" ? `Ostalo je samo ${product.stock} kom. na zalihi` : lang === "sl" ? `Na zalogi je le še ${product.stock} kosov` : lang === "lt" ? `Liko tik ${product.stock} vnt.` : lang === "lv" ? `Atlikuši tikai ${product.stock} gab.` : lang === "no" ? `Bare ${product.stock} igjen på lager` : lang === "fi" ? `Vain ${product.stock} kpl jäljellä` : lang === "da" ? `Kun ${product.stock} stk. tilbage` : lang === "sv" ? `Endast ${product.stock} st. kvar` : lang === "pl" ? `Zostało tylko ${product.stock} szt.` : lang === "tr" ? `Yalnızca ${product.stock} adet kaldı` : lang === "ru" ? `Осталось всего: ${product.stock} шт.` : `Only ${product.stock} left`}
              </p>
            )}
          </div>

          <div className="prose prose-sm mb-10 text-gray-600 leading-relaxed">
            {description ? (
              <p className="whitespace-pre-wrap">{description}</p>
            ) : (
              <p className="italic text-gray-400">{lang === "zh" ? "暂无商品说明。" : lang === "es" ? "Sin descripción disponible." : lang === "fr" ? "Aucune description disponible." : lang === "de" ? "Keine Beschreibung verfügbar." : lang === "it" ? "Nessuna descrizione disponibile." : lang === "pt" ? "Nenhuma descrição disponível." : lang === "nl" ? "Geen beschrijving beschikbaar." : lang === "ko" ? "설명이 없습니다." : lang === "ar" ? "لا يوجد وصف متاح." : lang === "hu" ? "Nincs leírás." : lang === "ro" ? "Nicio descriere." : lang === "sk" ? "Bez popisu." : lang === "bg" ? "Без описание." : lang === "hr" ? "Bez opisa." : lang === "sl" ? "Brez opisa." : lang === "lt" ? "Aprašymo nėra." : lang === "lv" ? "Nav apraksta." : lang === "no" ? "Ingen beskrivelse." : lang === "fi" ? "Ei kuvausta." : lang === "da" ? "Ingen beskrivelse." : lang === "sv" ? "Ingen beskrivning." : lang === "pl" ? "Brak opisu." : lang === "tr" ? "Açıklama bulunmuyor." : lang === "ru" ? "Описание отсутствует." : "No description available."}</p>
            )}
          </div>

          <div className="mt-auto space-y-3">
            {product.status === "on_sale" ? (
              <>
                <button
                  onClick={handleAddToCart}
                  disabled={added}
                  className={`w-full py-4 rounded-2xl font-black text-sm transition-all shadow-lg active:scale-95 ${
                    added
                      ? "bg-green-500 text-white"
                      : "bg-black text-white hover:bg-gray-900"
                  }`}
                >
                  {lang === "zh" ? (added ? "✓ 已加入购物车" : inCart ? "再加一件" : "加入购物车") : lang === "es" ? (added ? "✓ Añadido al carrito" : inCart ? "Añadir más al carrito" : "Añadir al carrito") : lang === "fr" ? (added ? "✓ Ajouté au panier" : inCart ? "Ajouter encore au panier" : "Ajouter au panier") : lang === "de" ? (added ? "✓ Zum Warenkorb hinzugefügt" : inCart ? "Weiteres zum Warenkorb hinzufügen" : "In den Warenkorb") : lang === "it" ? (added ? "✓ Aggiunto al carrello" : inCart ? "Aggiungi altro al carrello" : "Aggiungi al carrello") : lang === "pt" ? (added ? "✓ Adicionado ao carrinho" : inCart ? "Adicionar mais ao carrinho" : "Adicionar ao carrinho") : lang === "nl" ? (added ? "✓ Toegevoegd aan winkelwagen" : inCart ? "Meer toevoegen aan winkelwagen" : "Aan winkelwagen toevoegen"): lang === "ko" ? (added ? "✓ 장바구니에 담았습니다" : inCart ? "장바구니에 더 담기" : "장바구니에 담기") : lang === "ar" ? (added ? "✓ تمت الإضافة إلى سلة التسوق" : inCart ? "إضافة المزيد إلى سلة التسوق" : "إضافة إلى سلة التسوق") : lang === "hu" ? (added ? "✓ Hozzáadva a kosárhoz" : inCart ? "Még egy hozzáadása a kosárhoz" : "Kosárba") : lang === "ro" ? (added ? "✓ Adăugat în coș" : inCart ? "Adaugă încă unul în coș" : "Adaugă în coș") : lang === "sk" ? (added ? "✓ Pridané do košíka" : inCart ? "Pridať ďalší do košíka" : "Pridať do košíka") : lang === "bg" ? (added ? "✓ Добавено в количката" : inCart ? "Добави още едно в количката" : "Добави в количката") : lang === "hr" ? (added ? "✓ Dodano u košaricu" : inCart ? "Dodaj još jedan u košaricu" : "Dodaj u košaricu") : lang === "sl" ? (added ? "✓ Dodano v košarico" : inCart ? "Dodaj še enega v košarico" : "Dodaj v košarico") : lang === "lt" ? (added ? "✓ Pridėta į krepšelį" : inCart ? "Pridėti dar vieną į krepšelį" : "Pridėti į krepšelį") : lang === "lv" ? (added ? "✓ Pievienots grozam" : inCart ? "Pievienot vēl vienu grozam" : "Pievienot grozam") : lang === "no" ? (added ? "✓ Lagt i handlevognen" : inCart ? "Legg til én til i handlevognen" : "Legg i handlevognen") : lang === "fi" ? (added ? "✓ Lisätty ostoskoriin" : inCart ? "Lisää vielä yksi ostoskoriin" : "Lisää ostoskoriin") : lang === "da" ? (added ? "✓ Tilføjet til indkøbskurven" : inCart ? "Tilføj endnu en til indkøbskurven" : "Tilføj til indkøbskurven") : lang === "sv" ? (added ? "✓ Tillagd i kundvagnen" : inCart ? "Lägg till en till i kundvagnen" : "Lägg till i kundvagnen") : lang === "pl" ? (added ? "✓ Dodano do koszyka" : inCart ? "Dodaj kolejną sztukę do koszyka" : "Dodaj do koszyka") : lang === "tr" ? (added ? "✓ Sepete Eklendi" : inCart ? "Sepete Bir Tane Daha Ekle" : "Sepete Ekle") : lang === "ru" ? (added ? "✓ Добавлено в корзину" : inCart ? "Добавить ещё в корзину" : "Добавить в корзину") : added ? "✓ Added to Cart" : inCart ? "Add More to Cart" : "Add to Cart"}
                </button>
                {inCart && (
                  <Link
                    href={localize("/shop/cart")}
                    className="w-full flex items-center justify-center gap-2 py-4 border border-black rounded-2xl font-black text-sm hover:bg-black hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {lang === "zh" ? "前往购物车" : lang === "es" ? "Ir al carrito" : lang === "fr" ? "Aller au panier" : lang === "de" ? "Zum Warenkorb" : lang === "it" ? "Aggiungi al carrello" : lang === "pt" ? "Adicionar ao carrinho" : lang === "nl" ? "Naar winkelwagen" : lang === "ko" ? "장바구니로 이동" : lang === "ar" ? "الذهاب إلى سلة التسوق" : lang === "hu" ? "Ugrás a kosárhoz" : lang === "ro" ? "Mergi la coș" : lang === "sk" ? "Prejsť do košíka" : lang === "bg" ? "Към количката" : lang === "hr" ? "U košaricu" : lang === "sl" ? "V košarico" : lang === "lt" ? "Į krepšelį" : lang === "lv" ? "Uz grozu" : lang === "no" ? "Gå til handlevognen" : lang === "fi" ? "Siirry ostoskoriin" : lang === "da" ? "Gå til indkøbskurven" : lang === "sv" ? "Gå till kundvagnen" : lang === "pl" ? "Przejdź do koszyka" : lang === "tr" ? "Sepete Git" : lang === "ru" ? "Перейти в корзину" : "Go to Cart"}
                  </Link>
                )}
              </>
            ) : (
              <button
                disabled
                className="w-full py-4 bg-gray-100 text-gray-400 rounded-2xl font-black text-sm cursor-not-allowed"
              >
                {lang === "zh" ? (product.status === "sold_out" ? "已售罄" : "即将上架") : lang === "es" ? (product.status === "sold_out" ? "Agotado" : "Próximamente") : lang === "fr" ? (product.status === "sold_out" ? "Épuisé" : "Bientôt disponible") : lang === "de" ? (product.status === "sold_out" ? "Ausverkauft" : "Demnächst verfügbar") : lang === "it" ? (product.status === "sold_out" ? "Esaurito" : "Prossimamente") : lang === "pt" ? (product.status === "sold_out" ? "Esgotado" : "Em breve") : lang === "nl" ? (product.status === "sold_out" ? "Uitverkocht" : "Binnenkort"): lang === "ko" ? (product.status === "sold_out" ? "품절" : "곧 공개") : lang === "ar" ? (product.status === "sold_out" ? "نفدت الكمية" : "قريبًا") : lang === "hu" ? (product.status === "sold_out" ? "Elfogyott" : "Hamarosan") : lang === "ro" ? (product.status === "sold_out" ? "Epuizat" : "În curând") : lang === "sk" ? (product.status === "sold_out" ? "Vypredané" : "Už čoskoro") : lang === "bg" ? (product.status === "sold_out" ? "Изчерпано" : "Очаквайте скоро") : lang === "hr" ? (product.status === "sold_out" ? "Rasprodano" : "Uskoro") : lang === "sl" ? (product.status === "sold_out" ? "Razprodano" : "Kmalu") : lang === "lt" ? (product.status === "sold_out" ? "Išparduota" : "Netrukus") : lang === "lv" ? (product.status === "sold_out" ? "Izpārdots" : "Drīzumā") : lang === "no" ? (product.status === "sold_out" ? "Utsolgt" : "Kommer snart") : lang === "fi" ? (product.status === "sold_out" ? "Loppuunmyyty" : "Tulossa pian") : lang === "da" ? (product.status === "sold_out" ? "Udsolgt" : "Kommer snart") : lang === "sv" ? (product.status === "sold_out" ? "Utsåld" : "Kommer snart") : lang === "pl" ? (product.status === "sold_out" ? "Wyprzedane" : "Wkrótce w sprzedaży") : lang === "tr" ? (product.status === "sold_out" ? "Tükendi" : "Yakında satışta") : lang === "ru" ? (product.status === "sold_out" ? "Распродано" : "Скоро в продаже") : product.status === "sold_out" ? "Sold Out" : "Coming Soon"}
              </button>
            )}
            <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest rtl:tracking-normal font-bold">
              {lang === "zh" ? "由 Stripe 提供安全结账" : lang === "es" ? "Compra segura con Stripe" : lang === "fr" ? "Paiement sécurisé avec Stripe" : lang === "de" ? "Sichere Zahlung mit Stripe" : lang === "it" ? "Pagamento sicuro con Stripe" : lang === "pt" ? "Pagamento seguro com Stripe" : lang === "nl" ? "Veilig betalen met Stripe" : lang === "ko" ? "Stripe 안전 결제" : lang === "ar" ? "دفع آمن عبر Stripe" : lang === "hu" ? "Biztonságos fizetés Stripe-on keresztül" : lang === "ro" ? "Plată securizată prin Stripe" : lang === "sk" ? "Bezpečná platba cez Stripe" : lang === "bg" ? "Сигурно плащане чрез Stripe" : lang === "hr" ? "Sigurno plaćanje putem Stripea" : lang === "sl" ? "Varno plačilo prek Stripea" : lang === "lt" ? "Saugus mokėjimas per Stripe" : lang === "lv" ? "Drošs maksājums, izmantojot Stripe" : lang === "no" ? "Sikker betaling via Stripe" : lang === "fi" ? "Turvallinen maksu Stripen kautta" : lang === "da" ? "Sikker betaling via Stripe" : lang === "sv" ? "Säker betalning via Stripe" : lang === "pl" ? "Bezpieczna finalizacja zamówienia przez Stripe" : lang === "tr" ? "Stripe ile Güvenli Ödeme" : lang === "ru" ? "Безопасная оплата через Stripe" : "Secure Checkout with Stripe"}
            </p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-black/5">
        <div className="p-6 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-3">🚚</div>
          <h3 className="font-bold text-sm mb-2 uppercase tracking-tight rtl:tracking-normal">{lang === "zh" ? "全球配送" : lang === "es" ? "Envío a todo el mundo" : lang === "fr" ? "Livraison dans le monde entier" : lang === "de" ? "Weltweiter Versand" : lang === "it" ? "Spedizione in tutto il mondo" : lang === "pt" ? "Envio para todo o mundo" : lang === "nl" ? "Wereldwijde verzending" : lang === "ko" ? "전 세계 배송" : lang === "ar" ? "شحن إلى جميع أنحاء العالم" : lang === "hu" ? "Világszerte történő szállítás" : lang === "ro" ? "Livrare în întreaga lume" : lang === "sk" ? "Doručenie do celého sveta" : lang === "bg" ? "Доставка по целия свят" : lang === "hr" ? "Dostava diljem svijeta" : lang === "sl" ? "Dostava po vsem svetu" : lang === "lt" ? "Pristatymas visame pasaulyje" : lang === "lv" ? "Piegāde visā pasaulē" : lang === "no" ? "Levering over hele verden" : lang === "fi" ? "Toimitus kaikkialle maailmaan" : lang === "da" ? "Fragt til hele verden" : lang === "sv" ? "Frakt till hela världen" : lang === "pl" ? "Wysyłka na cały świat" : lang === "tr" ? "Dünya Çapında Kargo" : lang === "ru" ? "Доставка по всему миру" : "Worldwide Shipping"}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            {lang === "zh" ? "所有实物商品均可快速配送并提供物流追踪。" : lang === "es" ? "Envío rápido con seguimiento disponible para todos los productos físicos." : lang === "fr" ? "Livraison rapide avec suivi disponible pour tous les produits physiques." : lang === "de" ? "Schneller Versand mit Sendungsverfolgung für alle physischen Produkte verfügbar." : lang === "it" ? "Spedizione rapida con tracciamento disponibile per tutti i prodotti fisici." : lang === "pt" ? "Envio rápido com rastreamento disponível para todos os produtos físicos." : lang === "nl" ? "Snelle verzending met tracking voor alle fysieke producten." : lang === "ko" ? "모든 실물 상품은 추적 가능한 빠른 배송으로 보내 드립니다." : lang === "ar" ? "يتوفر شحن سريع وقابل للتتبع لجميع المنتجات المادية." : lang === "hu" ? "Minden fizikai termékhez gyors, nyomon követhető szállítás érhető el." : lang === "ro" ? "Livrare rapidă, cu urmărire, disponibilă pentru toate produsele fizice." : lang === "sk" ? "Rýchle doručenie so sledovaním zásielky je dostupné pre všetky fyzické produkty." : lang === "bg" ? "Бърза доставка с проследяване е налична за всички физически продукти." : lang === "hr" ? "Brza dostava s praćenjem dostupna je za sve fizičke proizvode." : lang === "sl" ? "Hitra dostava s sledenjem je na voljo za vse fizične izdelke." : lang === "lt" ? "Visoms fizinėms prekėms galimas greitas pristatymas su sekimu." : lang === "lv" ? "Visām fiziskajām precēm pieejama ātra piegāde ar izsekošanu." : lang === "no" ? "Rask levering med sporing er tilgjengelig for alle fysiske produkter." : lang === "fi" ? "Nopea seurannalla varustettu toimitus on saatavilla kaikille fyysisille tuotteille." : lang === "da" ? "Hurtig fragt med sporing er tilgængelig for alle fysiske produkter." : lang === "sv" ? "Snabb spårbar frakt finns för alla fysiska produkter." : lang === "pl" ? "Szybka wysyłka z możliwością śledzenia dostępna dla wszystkich produktów fizycznych." : lang === "tr" ? "Tüm fiziksel ürünler için takipli hızlı kargo mevcuttur." : lang === "ru" ? "Для всех физических товаров доступна быстрая доставка с отслеживанием." : "Fast and tracked shipping available for all physical goods."}
          </p>
        </div>
        <div className="p-6 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-3">⚡</div>
          <h3 className="font-bold text-sm mb-2 uppercase tracking-tight rtl:tracking-normal">{lang === "zh" ? "数字内容即时交付" : lang === "es" ? "Acceso digital instantáneo" : lang === "fr" ? "Accès numérique instantané" : lang === "de" ? "Sofortiger digitaler Zugang" : lang === "it" ? "Accesso digitale immediato" : lang === "pt" ? "Acesso digital imediato" : lang === "nl" ? "Directe digitale toegang" : lang === "ko" ? "즉시 디지털 이용 가능" : lang === "ar" ? "وصول رقمي فوري" : lang === "hu" ? "Azonnali digitális hozzáférés" : lang === "ro" ? "Acces digital instant" : lang === "sk" ? "Okamžitý digitálny prístup" : lang === "bg" ? "Незабавен дигитален достъп" : lang === "hr" ? "Trenutačni digitalni pristup" : lang === "sl" ? "Takojšen digitalni dostop" : lang === "lt" ? "Momentinė skaitmeninė prieiga" : lang === "lv" ? "Tūlītēja digitālā piekļuve" : lang === "no" ? "Umiddelbar digital tilgang" : lang === "fi" ? "Välitön digitaalinen pääsy" : lang === "da" ? "Øjeblikkelig digital adgang" : lang === "sv" ? "Omedelbar digital åtkomst" : lang === "pl" ? "Natychmiastowy dostęp cyfrowy" : lang === "tr" ? "Dijital İçeriğe Anında Erişim" : lang === "ru" ? "Мгновенный доступ к цифровому контенту" : "Instant Digital Access"}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            {lang === "zh" ? "数字内容在结账后立即交付。" : lang === "es" ? "El contenido digital se entrega inmediatamente después de la compra." : lang === "fr" ? "Le contenu numérique est livré immédiatement après l’achat." : lang === "de" ? "Digitale Inhalte werden unmittelbar nach dem Kauf geliefert." : lang === "it" ? "I contenuti digitali vengono consegnati subito dopo l’acquisto." : lang === "pt" ? "O conteúdo digital é entregue imediatamente após a compra." : lang === "nl" ? "Digitale inhoud wordt direct na aankoop geleverd." : lang === "ko" ? "디지털 콘텐츠는 결제 직후 전달됩니다." : lang === "ar" ? "يتم تسليم المحتوى الرقمي فور إتمام الدفع." : lang === "hu" ? "A digitális tartalmat a fizetés után azonnal kézbesítjük." : lang === "ro" ? "Conținutul digital este livrat imediat după plată." : lang === "sk" ? "Digitálny obsah sa doručí ihneď po zaplatení." : lang === "bg" ? "Дигиталното съдържание се доставя веднага след плащането." : lang === "hr" ? "Digitalni sadržaj isporučuje se odmah nakon plaćanja." : lang === "sl" ? "Digitalna vsebina se dostavi takoj po plačilu." : lang === "lt" ? "Skaitmeninis turinys pristatomas iškart po apmokėjimo." : lang === "lv" ? "Digitālais saturs tiek piegādāts uzreiz pēc apmaksas." : lang === "no" ? "Digitalt innhold leveres umiddelbart etter betaling." : lang === "fi" ? "Digitaalinen sisältö toimitetaan heti maksun jälkeen." : lang === "da" ? "Digitalt indhold leveres umiddelbart efter betalingen." : lang === "sv" ? "Digitalt innehåll levereras omedelbart efter betalningen." : lang === "pl" ? "Treści cyfrowe są dostarczane natychmiast po finalizacji zamówienia." : lang === "tr" ? "Dijital içerik, ödeme tamamlandıktan hemen sonra teslim edilir." : lang === "ru" ? "Цифровой контент доставляется сразу после оплаты." : "Digital content is delivered immediately after checkout."}
          </p>
        </div>
        <div className="p-6 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-3">🛡️</div>
          <h3 className="font-bold text-sm mb-2 uppercase tracking-tight rtl:tracking-normal">{lang === "zh" ? "安全支付" : lang === "es" ? "Pago seguro" : lang === "fr" ? "Paiement sécurisé" : lang === "de" ? "Sichere Zahlung" : lang === "it" ? "Pagamento sicuro" : lang === "pt" ? "Pagamento seguro" : lang === "nl" ? "Veilige betaling" : lang === "ko" ? "안전 결제" : lang === "ar" ? "دفع آمن" : lang === "hu" ? "Biztonságos fizetés" : lang === "ro" ? "Plată securizată" : lang === "sk" ? "Bezpečná platba" : lang === "bg" ? "Сигурно плащане" : lang === "hr" ? "Sigurno plaćanje" : lang === "sl" ? "Varno plačilo" : lang === "lt" ? "Saugus mokėjimas" : lang === "lv" ? "Drošs maksājums" : lang === "no" ? "Sikker betaling" : lang === "fi" ? "Turvallinen maksu" : lang === "da" ? "Sikker betaling" : lang === "sv" ? "Säker betalning" : lang === "pl" ? "Bezpieczna płatność" : lang === "tr" ? "Güvenli Ödeme" : lang === "ru" ? "Безопасная оплата" : "Secure Payment"}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            {lang === "zh" ? "所有交易均由 Stripe 安全处理。" : lang === "es" ? "Todas las transacciones se procesan de forma segura a través de Stripe." : lang === "fr" ? "Toutes les transactions sont traitées de manière sécurisée via Stripe." : lang === "de" ? "Alle Transaktionen werden sicher über Stripe abgewickelt." : lang === "it" ? "Tutte le transazioni sono gestite in modo sicuro tramite Stripe." : lang === "pt" ? "Todas as transações são processadas com segurança pela Stripe." : lang === "nl" ? "Alle transacties worden veilig verwerkt door Stripe." : lang === "ko" ? "모든 거래는 Stripe를 통해 안전하게 처리됩니다." : lang === "ar" ? "تتم معالجة جميع المعاملات بأمان عبر Stripe." : lang === "hu" ? "Minden fizetést biztonságosan a Stripe kezel." : lang === "ro" ? "Toate plățile sunt procesate în siguranță de Stripe." : lang === "sk" ? "Všetky platby bezpečne spracúva Stripe." : lang === "bg" ? "Всички плащания се обработват сигурно от Stripe." : lang === "hr" ? "Sva plaćanja sigurno obrađuje Stripe." : lang === "sl" ? "Vsa plačila varno obdeluje Stripe." : lang === "lt" ? "Visus mokėjimus saugiai apdoroja Stripe." : lang === "lv" ? "Visus maksājumus droši apstrādā Stripe." : lang === "no" ? "Alle betalinger behandles sikkert via Stripe." : lang === "fi" ? "Kaikki maksut käsitellään turvallisesti Stripen kautta." : lang === "da" ? "Alle transaktioner håndteres sikkert af Stripe." : lang === "sv" ? "Alla transaktioner hanteras säkert av Stripe." : lang === "pl" ? "Wszystkie transakcje są bezpiecznie obsługiwane przez Stripe." : lang === "tr" ? "Tüm ödemeler Stripe üzerinden güvenle işlenir." : lang === "ru" ? "Все платежи безопасно обрабатываются через Stripe." : "All transactions are handled securely by Stripe."}
          </p>
        </div>
      </div>
    </div>
  );
}
