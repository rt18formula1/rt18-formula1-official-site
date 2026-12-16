"use client";
import { useCart } from "./cart-context";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export function CartClient() {
  const { items, removeItem, updateQuantity, totalPrice, totalCount } = useCart();
  const { language: lang, localize} = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    const checkUser = async () => {
      if (!supabase) return;
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    checkUser();
  }, []);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-8">🛒</div>
        <h1 className="text-3xl font-black tracking-tight rtl:tracking-normaler mb-4">{lang === "zh" ? "购物车是空的" : lang === "es" ? "Tu carrito está vacío" : lang === "fr" ? "Votre panier est vide" : lang === "de" ? "Ihr Warenkorb ist leer" : lang === "it" ? "Il tuo carrello è vuoto" : lang === "pt" ? "Seu carrinho está vazio" : lang === "nl" ? "Je winkelwagen is leeg" : lang === "ko" ? "장바구니가 비어 있습니다" : lang === "ar" ? "سلة التسوق فارغة" : lang === "hu" ? "A kosarad üres" : lang === "ro" ? "Coșul tău este gol" : lang === "sk" ? "Tvoj košík je prázdny" : lang === "bg" ? "Количката ти е празна" : lang === "hr" ? "Tvoja je košarica prazna" : lang === "sl" ? "Tvoja košarica je prazna" : lang === "lt" ? "Tavo krepšelis tuščias" : lang === "lv" ? "Tavs grozs ir tukšs" : lang === "no" ? "Handlevognen din er tom" : lang === "fi" ? "Ostoskorisi on tyhjä" : lang === "da" ? "Din indkøbskurv er tom" : lang === "sv" ? "Din kundvagn är tom" : lang === "pl" ? "Twój koszyk jest pusty" : lang === "tr" ? "Sepetiniz boş" : lang === "ru" ? "Ваша корзина пуста" : "Your cart is empty"}</h1>
        <p className="text-gray-500 mb-10">{lang === "zh" ? "为您的收藏增添一份 F1 热情吧。" : lang === "es" ? "Añade un poco de pasión por la F1 a tu colección." : lang === "fr" ? "Ajoutez un peu de passion F1 à votre collection." : lang === "de" ? "Fügen Sie Ihrer Sammlung etwas F1-Leidenschaft hinzu." : lang === "it" ? "Aggiungi un po’ di passione per la F1 alla tua collezione." : lang === "pt" ? "Adicione um pouco da paixão pela F1 à sua coleção." : lang === "nl" ? "Voeg wat F1-passie toe aan je collectie." : lang === "ko" ? "컬렉션에 F1에 대한 열정을 더해 보세요." : lang === "ar" ? "أضف بعض شغف F1 إلى مجموعتك." : lang === "hu" ? "Adj a gyűjteményedhez egy csipetnyi F1-szenvedélyt." : lang === "ro" ? "Adaugă o notă de pasiune pentru F1 în colecția ta." : lang === "sk" ? "Pridaj do svojej zbierky kúsok vášne pre F1." : lang === "bg" ? "Добави малко страст към F1 в колекцията си." : lang === "hr" ? "Dodaj malo strasti za F1 u svoju zbirku." : lang === "sl" ? "Dodaj svoji zbirki nekaj strasti do F1." : lang === "lt" ? "Papildyk savo kolekciją aistra F1." : lang === "lv" ? "Papildini savu kolekciju ar aizrautību par F1." : lang === "no" ? "Gi samlingen din et snev av F1-passjon." : lang === "fi" ? "Lisää kokoelmaasi ripaus F1-intohimoa." : lang === "da" ? "Tilføj lidt F1-passion til din samling." : lang === "sv" ? "Lägg till lite F1-passion i din samling." : lang === "pl" ? "Dodaj trochę pasji do F1 do swojej kolekcji." : lang === "tr" ? "Koleksiyonunuza biraz Formula 1 tutkusu katın." : lang === "ru" ? "Добавьте в свою коллекцию немного страсти к Формуле-1." : "Add some F1 passion to your collection."}</p>
        <Link
          href={localize("/shop")}
          className="inline-block px-8 py-4 bg-black text-white rounded-2xl font-black text-sm hover:bg-gray-900 transition-colors shadow-lg"
        >
          {lang === "zh" ? "浏览商店" : lang === "es" ? "Explorar la tienda" : lang === "fr" ? "Explorer la boutique" : lang === "de" ? "Shop entdecken" : lang === "it" ? "Esplora il negozio" : lang === "pt" ? "Explorar a loja" : lang === "nl" ? "Winkel verkennen" : lang === "ko" ? "숍 둘러보기" : lang === "ar" ? "تصفح المتجر" : lang === "hu" ? "Fedezd fel a boltot" : lang === "ro" ? "Descoperă magazinul" : lang === "sk" ? "Preskúmať obchod" : lang === "bg" ? "Разгледай магазина" : lang === "hr" ? "Pregledaj trgovinu" : lang === "sl" ? "Prebrskaj trgovino" : lang === "lt" ? "Naršyti parduotuvę" : lang === "lv" ? "Pārlūkot veikalu" : lang === "no" ? "Utforsk butikken" : lang === "fi" ? "Selaa kauppaa" : lang === "da" ? "Gennemse butikken" : lang === "sv" ? "Bläddra i butiken" : lang === "pl" ? "Przeglądaj sklep" : lang === "tr" ? "Mağazayı Keşfet" : lang === "ru" ? "Перейти в магазин" : "Explore Shop"}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-black tracking-tight rtl:tracking-normaler">{lang === "zh" ? "购物车" : lang === "es" ? "Carrito" : lang === "fr" ? "Panier" : lang === "de" ? "Warenkorb" : lang === "it" ? "Carrello" : lang === "pt" ? "Carrinho" : lang === "nl" ? "Winkelwagen" : lang === "ko" ? "장바구니" : lang === "ar" ? "سلة التسوق" : lang === "hu" ? "Kosár" : lang === "ro" ? "Coș" : lang === "sk" ? "Košík" : lang === "bg" ? "Количка" : lang === "hr" ? "Košarica" : lang === "sl" ? "Košarica" : lang === "lt" ? "Krepšelis" : lang === "lv" ? "Grozs" : lang === "no" ? "Handlevogn" : lang === "fi" ? "Ostoskori" : lang === "da" ? "Indkøbskurv" : lang === "sv" ? "Kundvagn" : lang === "pl" ? "Koszyk" : lang === "tr" ? "Sepet" : lang === "ru" ? "Корзина" : "Cart"}</h1>
        <p className="text-sm text-gray-400">{lang === "zh" ? `${totalCount} 件商品` : lang === "es" ? `${totalCount} artículo${totalCount !== 1 ? "s" : ""}` : lang === "fr" ? `${totalCount} article${totalCount !== 1 ? "s" : ""}` : lang === "de" ? `${totalCount} Artikel` : lang === "it" ? `${totalCount} articol${totalCount !== 1 ? "i" : "o"}` : lang === "pt" ? `${totalCount} ${totalCount !== 1 ? "itens" : "item"}` : lang === "nl" ? `${totalCount} ${totalCount !== 1 ? "artikelen" : "artikel"}` : lang === "ko" ? `${totalCount}개 상품` : lang === "ar" ? `عدد المنتجات: ${totalCount}` : lang === "hu" ? `${totalCount} termék` : lang === "ro" ? `${totalCount} produse` : lang === "sk" ? `${totalCount} produktov` : lang === "bg" ? `${totalCount} продукта` : lang === "hr" ? `${totalCount} proizvoda` : lang === "sl" ? `${totalCount} izdelkov` : lang === "lt" ? `${totalCount} prekės` : lang === "lv" ? `${totalCount} preces` : lang === "no" ? `${totalCount} ${totalCount === 1 ? "produkt" : "produkter"}` : lang === "fi" ? `${totalCount} ${totalCount === 1 ? "tuote" : "tuotetta"}` : lang === "da" ? `${totalCount} ${totalCount === 1 ? "produkt" : "produkter"}` : lang === "sv" ? `${totalCount} ${totalCount === 1 ? "produkt" : "produkter"}` : lang === "pl" ? `${totalCount} ${totalCount === 1 ? "produkt" : totalCount < 5 ? "produkty" : "produktów"}` : lang === "tr" ? `${totalCount} ürün` : lang === "ru" ? `${totalCount} шт.` : `${totalCount} item${totalCount !== 1 ? "s" : ""}`}</p>
      </div>

      <div className="flex flex-col gap-8">
        {/* Item List */}
        <div className="space-y-4">
          {items.map((item) => {
            const isDigital = item.type === "digital" || item.type === "skill";
            return (
              <div key={item.id} className="flex gap-5 items-center border border-black/8 rounded-2xl p-5 hover:border-black/20 transition-colors">
                <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-black/5">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name_en} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] font-black text-gray-300">
                      {(item.type || "item").toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm leading-tight mb-0.5 truncate">
                    {(lang === "ja" || lang === "zh") ? item.name_ja : item.name_en}
                  </h3>
                  <p className="text-xs text-gray-400 uppercase tracking-widest rtl:tracking-normal font-bold mb-3">
                    {item.type}
                  </p>

                  <div className="flex items-center gap-4">
                    {isDigital ? (
                      <span className="text-[10px] font-black text-gray-400 border border-black/10 rounded-full px-3 py-1 uppercase tracking-widest rtl:tracking-normal">
                        {lang === "zh" ? "数量：1（数字商品）" : lang === "es" ? "Cant.: 1 (digital)" : lang === "fr" ? "Qté : 1 (numérique)" : lang === "de" ? "Anz.: 1 (digital)" : lang === "it" ? "Qtà: 1 (digitale)" : lang === "pt" ? "Qtd.: 1 (digital)" : lang === "nl" ? "Aantal: 1 (digitaal)" : lang === "ko" ? "수량: 1 (디지털)" : lang === "ar" ? "الكمية: 1 (رقمي)" : lang === "hu" ? "Mennyiség: 1 (digitális termék)" : lang === "ro" ? "Cantitate: 1 (produs digital)" : lang === "sk" ? "Množstvo: 1 (digitálny produkt)" : lang === "bg" ? "Количество: 1 (дигитален продукт)" : lang === "hr" ? "Količina: 1 (digitalni proizvod)" : lang === "sl" ? "Količina: 1 (digitalni izdelek)" : lang === "lt" ? "Kiekis: 1 (skaitmeninė prekė)" : lang === "lv" ? "Daudzums: 1 (digitālā prece)" : lang === "no" ? "Antall: 1 (digitalt produkt)" : lang === "fi" ? "Määrä: 1 (digitaalinen tuote)" : lang === "da" ? "Antal: 1 (digitalt produkt)" : lang === "sv" ? "Antal: 1 (digital produkt)" : lang === "pl" ? "Ilość: 1 (produkt cyfrowy)" : lang === "tr" ? "Adet: 1 (Dijital)" : lang === "ru" ? "Кол-во: 1 (цифровой товар)" : "Qty: 1 (Digital)"}
                      </span>
                    ) : (
                      <div className="flex items-center border border-black/10 rounded-full px-1 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors text-gray-600 font-bold"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors text-gray-600 font-bold"
                        >
                          +
                        </button>
                      </div>
                    )}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[10px] font-black text-red-400 hover:text-red-600 transition-colors uppercase tracking-tight rtl:tracking-normaler"
                    >
                      {lang === "zh" ? "移除" : lang === "es" ? "Eliminar" : lang === "fr" ? "Supprimer" : lang === "de" ? "Entfernen" : lang === "it" ? "Rimuovi" : lang === "pt" ? "Remover" : lang === "nl" ? "Verwijderen" : lang === "ko" ? "삭제" : lang === "ar" ? "حذف" : lang === "hu" ? "Eltávolítás" : lang === "ro" ? "Elimină" : lang === "sk" ? "Odstrániť" : lang === "bg" ? "Премахни" : lang === "hr" ? "Ukloni" : lang === "sl" ? "Odstrani" : lang === "lt" ? "Pašalinti" : lang === "lv" ? "Noņemt" : lang === "no" ? "Fjern" : lang === "fi" ? "Poista" : lang === "da" ? "Fjern" : lang === "sv" ? "Ta bort" : lang === "pl" ? "Usuń" : lang === "tr" ? "Kaldır" : lang === "ru" ? "Удалить" : "Remove"}
                    </button>
                  </div>
                </div>

                <div className="text-end shrink-0">
                  <p className="font-black text-sm">&yen;{(item.price * item.quantity).toLocaleString()}</p>
                  {!isDigital && item.quantity > 1 && (
                    <p className="text-[10px] text-gray-400 mt-0.5">&yen;{item.price.toLocaleString()}{lang === "zh" ? " / 件" : lang === "es" ? " cada uno" : lang === "fr" ? " pièce" : lang === "de" ? " pro Stück" : lang === "it" ? " ciascuno" : lang === "pt" ? " cada" : lang === "nl" ? " per stuk" : lang === "ko" ? " 개당" : lang === "ar" ? " لكل واحد" : lang === "hu" ? " / db" : lang === "ro" ? " / buc." : lang === "sk" ? " / ks" : lang === "bg" ? " / бр." : lang === "hr" ? " / kom." : lang === "sl" ? " / kos" : lang === "lt" ? " / vnt." : lang === "lv" ? " / gab." : lang === "no" ? " / stk." : lang === "fi" ? " / kpl" : lang === "da" ? " / stk." : lang === "sv" ? " / st." : lang === "pl" ? " / szt." : lang === "tr" ? " / adet" : lang === "ru" ? " за шт." : " each"}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-3xl p-8 border border-black/5">
          <div className="space-y-3 mb-8">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">{lang === "zh" ? `小计（${totalCount} 件）` : lang === "es" ? `Subtotal (${totalCount} artículo${totalCount !== 1 ? "s" : ""})` : lang === "fr" ? `Sous-total (${totalCount} article${totalCount !== 1 ? "s" : ""})` : lang === "de" ? `Zwischensumme (${totalCount} Artikel)` : lang === "it" ? `Subtotale (${totalCount} articol${totalCount !== 1 ? "i" : "o"})` : lang === "pt" ? `Subtotal (${totalCount} ${totalCount !== 1 ? "itens" : "item"})` : lang === "nl" ? `Subtotaal (${totalCount} ${totalCount !== 1 ? "artikelen" : "artikel"})` : lang === "ko" ? `소계 (상품 ${totalCount}개)` : lang === "ar" ? `المجموع الفرعي (${totalCount} منتج)` : lang === "hu" ? `Részösszeg (${totalCount} termék)` : lang === "ro" ? `Subtotal (${totalCount} produse)` : lang === "sk" ? `Medzisúčet (${totalCount} produktov)` : lang === "bg" ? `Междинна сума (${totalCount} продукта)` : lang === "hr" ? `Međuzbroj (${totalCount} proizvoda)` : lang === "sl" ? `Vmesni seštevek (${totalCount} izdelkov)` : lang === "lt" ? `Tarpinė suma (${totalCount} prekės)` : lang === "lv" ? `Starpsumma (${totalCount} preces)` : lang === "no" ? `Delsum (${totalCount} ${totalCount === 1 ? "produkt" : "produkter"})` : lang === "fi" ? `Välisumma (${totalCount} ${totalCount === 1 ? "tuote" : "tuotetta"})` : lang === "da" ? `Subtotal (${totalCount} ${totalCount === 1 ? "produkt" : "produkter"})` : lang === "sv" ? `Delsumma (${totalCount} ${totalCount === 1 ? "produkt" : "produkter"})` : lang === "pl" ? `Suma częściowa (${totalCount} ${totalCount === 1 ? "produkt" : totalCount < 5 ? "produkty" : "produktów"})` : lang === "tr" ? `Ara toplam (${totalCount} ürün)` : lang === "ru" ? `Сумма товаров (${totalCount} шт.)` : `Subtotal (${totalCount} item${totalCount !== 1 ? "s" : ""})`}</span>
              <span className="font-bold">&yen;{totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">{lang === "zh" ? "运费" : lang === "es" ? "Envío" : lang === "fr" ? "Livraison" : lang === "de" ? "Versand" : lang === "it" ? "Spedizione" : lang === "pt" ? "Envio" : lang === "nl" ? "Verzending" : lang === "ko" ? "배송비" : lang === "ar" ? "الشحن" : lang === "hu" ? "Szállítás" : lang === "ro" ? "Livrare" : lang === "sk" ? "Doručenie" : lang === "bg" ? "Доставка" : lang === "hr" ? "Dostava" : lang === "sl" ? "Dostava" : lang === "lt" ? "Pristatymas" : lang === "lv" ? "Piegāde" : lang === "no" ? "Levering" : lang === "fi" ? "Toimitus" : lang === "da" ? "Fragt" : lang === "sv" ? "Frakt" : lang === "pl" ? "Wysyłka" : lang === "tr" ? "Kargo" : lang === "ru" ? "Доставка" : "Shipping"}</span>
              <span className="text-gray-400">{lang === "zh" ? "结账时计算" : lang === "es" ? "Calculado al finalizar la compra" : lang === "fr" ? "Calculée lors de la commande" : lang === "de" ? "Wird an der Kasse berechnet" : lang === "it" ? "Calcolata alla cassa" : lang === "pt" ? "Calculado no checkout" : lang === "nl" ? "Berekend bij het afrekenen" : lang === "ko" ? "결제 시 계산" : lang === "ar" ? "يُحسب عند الدفع" : lang === "hu" ? "A pénztárnál számítjuk ki" : lang === "ro" ? "Calculat la finalizarea comenzii" : lang === "sk" ? "Vypočíta sa pri dokončení objednávky" : lang === "bg" ? "Изчислява се при завършване на поръчката" : lang === "hr" ? "Izračunava se pri dovršetku kupnje" : lang === "sl" ? "Izračuna se ob zaključku nakupa" : lang === "lt" ? "Apskaičiuojama atsiskaitant" : lang === "lv" ? "Tiek aprēķināts norēķinoties" : lang === "no" ? "Beregnes i kassen" : lang === "fi" ? "Lasketaan kassalla" : lang === "da" ? "Beregnes ved kassen" : lang === "sv" ? "Beräknas i kassan" : lang === "pl" ? "Obliczana przy finalizacji zamówienia" : lang === "tr" ? "Ödeme sırasında hesaplanır" : lang === "ru" ? "Рассчитывается при оформлении заказа" : "Calculated at checkout"}</span>
            </div>
            <div className="pt-4 border-t border-black/10 flex justify-between items-center">
              <span className="font-black text-lg">{lang === "zh" ? "总计" : lang === "es" ? "Total" : lang === "fr" ? "Total" : lang === "de" ? "Gesamt" : lang === "it" ? "Totale" : lang === "pt" ? "Total" : lang === "nl" ? "Totaal" : lang === "ko" ? "합계" : lang === "ar" ? "الإجمالي" : lang === "hu" ? "Összesen" : lang === "ro" ? "Total" : lang === "sk" ? "Celkom" : lang === "bg" ? "Общо" : lang === "hr" ? "Ukupno" : lang === "sl" ? "Skupaj" : lang === "lt" ? "Iš viso" : lang === "lv" ? "Kopā" : lang === "no" ? "Totalt" : lang === "fi" ? "Yhteensä" : lang === "da" ? "Total" : lang === "sv" ? "Totalt" : lang === "pl" ? "Razem" : lang === "tr" ? "Toplam" : lang === "ru" ? "Итого" : "Total"}</span>
              <span className="font-black text-2xl">&yen;{totalPrice.toLocaleString()}</span>
            </div>
          </div>

          {user ? (
            <Link
              href={localize("/shop/checkout")}
              className="w-full block py-4 bg-black text-white text-center rounded-2xl font-black text-sm hover:bg-gray-900 transition-colors shadow-lg active:scale-[0.98]"
            >
              {lang === "zh" ? "前往结账 →" : lang === "es" ? "Ir a finalizar la compra →" : lang === "fr" ? "Passer la commande →" : lang === "de" ? "Zur Kasse →" : lang === "it" ? "Vai alla cassa →" : lang === "pt" ? "Ir para o checkout →" : lang === "nl" ? "Naar afrekenen →" : lang === "ko" ? "결제하기 →" : lang === "ar" ? "المتابعة إلى الدفع ←" : lang === "hu" ? "Tovább a pénztárhoz →" : lang === "ro" ? "Continuă spre finalizarea comenzii →" : lang === "sk" ? "Pokračovať k dokončeniu objednávky →" : lang === "bg" ? "Продължи към завършване на поръчката →" : lang === "hr" ? "Nastavi na dovršetak kupnje →" : lang === "sl" ? "Nadaljuj na zaključek nakupa →" : lang === "lt" ? "Tęsti į atsiskaitymą →" : lang === "lv" ? "Turpināt uz norēķināšanos →" : lang === "no" ? "Gå til kassen →" : lang === "fi" ? "Siirry kassalle →" : lang === "da" ? "Gå til kassen →" : lang === "sv" ? "Gå till kassan →" : lang === "pl" ? "Przejdź do finalizacji zamówienia →" : lang === "tr" ? "Ödemeye Geç →" : lang === "ru" ? "Перейти к оформлению заказа →" : "Proceed to Checkout →"}
            </Link>
          ) : (
            <div className="space-y-3">
              <Link
                href={localize("/shop/auth/login")}
                className="w-full block py-4 bg-black text-white text-center rounded-2xl font-black text-sm hover:bg-gray-900 transition-colors shadow-lg active:scale-[0.98]"
              >
                {lang === "zh" ? "登录后购买" : lang === "es" ? "Iniciar sesión para comprar" : lang === "fr" ? "Se connecter pour acheter" : lang === "de" ? "Zum Kaufen anmelden" : lang === "it" ? "Accedi per acquistare" : lang === "pt" ? "Entre para comprar" : lang === "nl" ? "Log in om te kopen" : lang === "ko" ? "로그인하고 구매하기" : lang === "ar" ? "تسجيل الدخول للشراء" : lang === "hu" ? "Jelentkezz be a vásárláshoz" : lang === "ro" ? "Conectează-te pentru a cumpăra" : lang === "sk" ? "Prihlás sa a nakupuj" : lang === "bg" ? "Влез и пазарувай" : lang === "hr" ? "Prijavi se i kupuj" : lang === "sl" ? "Prijavi se in nakupuj" : lang === "lt" ? "Prisijunk ir apsipirk" : lang === "lv" ? "Piesakies un iepērcies" : lang === "no" ? "Logg inn for å kjøpe" : lang === "fi" ? "Kirjaudu sisään ostaaksesi" : lang === "da" ? "Log ind for at købe" : lang === "sv" ? "Logga in för att köpa" : lang === "pl" ? "Zaloguj się, aby kupić" : lang === "tr" ? "Satın Almak İçin Giriş Yap" : lang === "ru" ? "Войти для покупки" : "Login to Purchase"}
              </Link>
              <p className="text-[10px] text-center text-gray-400">{lang === "zh" ? "登录或创建账户即可完成购买" : lang === "es" ? "Inicia sesión o crea una cuenta para completar tu compra" : lang === "fr" ? "Connectez-vous ou créez un compte pour finaliser votre achat" : lang === "de" ? "Melden Sie sich an oder erstellen Sie ein Konto, um Ihren Kauf abzuschließen" : lang === "it" ? "Accedi o crea un account per completare l’acquisto" : lang === "pt" ? "Entre ou crie uma conta para concluir a compra" : lang === "nl" ? "Log in of maak een account aan om je aankoop af te ronden" : lang === "ko" ? "구매를 완료하려면 로그인하거나 계정을 만들어 주세요" : lang === "ar" ? "سجّل الدخول أو أنشئ حسابًا لإتمام عملية الشراء" : lang === "hu" ? "A vásárlás befejezéséhez jelentkezz be vagy hozz létre fiókot" : lang === "ro" ? "Conectează-te sau creează un cont pentru a finaliza achiziția" : lang === "sk" ? "Prihlás sa alebo si vytvor účet na dokončenie nákupu" : lang === "bg" ? "Влез или създай акаунт, за да завършиш покупката" : lang === "hr" ? "Prijavi se ili stvori račun za dovršetak kupnje" : lang === "sl" ? "Prijavi se ali ustvari račun za zaključek nakupa" : lang === "lt" ? "Prisijunk arba susikurk paskyrą, kad galėtum atsiskaityti" : lang === "lv" ? "Piesakies vai izveido kontu, lai varētu norēķināties" : lang === "no" ? "Logg inn eller opprett en konto for å fullføre kjøpet" : lang === "fi" ? "Kirjaudu sisään tai luo tili suorittaaksesi ostoksen" : lang === "da" ? "Log ind eller opret en konto for at gennemføre købet" : lang === "sv" ? "Logga in eller skapa ett konto för att slutföra köpet" : lang === "pl" ? "Zaloguj się lub utwórz konto, aby dokończyć zakup" : lang === "tr" ? "Satın almayı tamamlamak için giriş yapın veya hesap oluşturun" : lang === "ru" ? "Войдите или создайте аккаунт, чтобы завершить покупку" : "Login or create an account to complete your purchase"}</p>
            </div>
          )}

          <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest rtl:tracking-normal font-bold mt-4">
            {lang === "zh" ? "由 Stripe 提供安全支付" : lang === "es" ? "Pagos seguros a través de Stripe" : lang === "fr" ? "Paiements sécurisés via Stripe" : lang === "de" ? "Sichere Zahlungen über Stripe" : lang === "it" ? "Pagamenti sicuri tramite Stripe" : lang === "pt" ? "Pagamentos seguros via Stripe" : lang === "nl" ? "Veilige betalingen via Stripe" : lang === "ko" ? "Stripe를 통한 안전 결제" : lang === "ar" ? "دفع آمن عبر Stripe" : lang === "hu" ? "Biztonságos fizetések Stripe-on keresztül" : lang === "ro" ? "Plăți securizate prin Stripe" : lang === "sk" ? "Bezpečné platby cez Stripe" : lang === "bg" ? "Сигурни плащания чрез Stripe" : lang === "hr" ? "Sigurna plaćanja putem Stripea" : lang === "sl" ? "Varna plačila prek Stripea" : lang === "lt" ? "Saugūs mokėjimai per Stripe" : lang === "lv" ? "Droši maksājumi, izmantojot Stripe" : lang === "no" ? "Sikre betalinger via Stripe" : lang === "fi" ? "Turvalliset maksut Stripen kautta" : lang === "da" ? "Sikre betalinger via Stripe" : lang === "sv" ? "Säkra betalningar via Stripe" : lang === "pl" ? "Bezpieczne płatności przez Stripe" : lang === "tr" ? "Stripe ile Güvenli Ödemeler" : lang === "ru" ? "Безопасные платежи через Stripe" : "Secure Payments via Stripe"}
          </p>
        </div>

        <div className="text-center">
          <Link href={localize("/shop")} className="text-sm text-gray-400 hover:text-black transition-colors font-bold">
            {lang === "zh" ? "← 继续购物" : lang === "es" ? "← Seguir comprando" : lang === "fr" ? "← Continuer mes achats" : lang === "de" ? "← Weiter einkaufen" : lang === "it" ? "← Continua lo shopping" : lang === "pt" ? "← Continuar comprando" : lang === "nl" ? "← Verder winkelen" : lang === "ko" ? "← 쇼핑 계속하기" : lang === "ar" ? "متابعة التسوق →" : lang === "hu" ? "← Vásárlás folytatása" : lang === "ro" ? "← Continuă cumpărăturile" : lang === "sk" ? "← Pokračovať v nákupe" : lang === "bg" ? "← Продължи с пазаруването" : lang === "hr" ? "← Nastavi kupovati" : lang === "sl" ? "← Nadaljuj z nakupovanjem" : lang === "lt" ? "← Tęsti apsipirkimą" : lang === "lv" ? "← Turpināt iepirkties" : lang === "no" ? "← Fortsett å handle" : lang === "fi" ? "← Jatka ostoksia" : lang === "da" ? "← Fortsæt med at handle" : lang === "sv" ? "← Fortsätt handla" : lang === "pl" ? "← Kontynuuj zakupy" : lang === "tr" ? "← Alışverişe Devam Et" : lang === "ru" ? "← Продолжить покупки" : "← Continue Shopping"}
          </Link>
        </div>
      </div>
    </div>
  );
}
