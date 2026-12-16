"use client";
import { useCart } from "./cart-context";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getMyProfile } from "@/lib/supabase-queries";
import { supabase } from "@/lib/supabaseClient";
import { useLanguage } from "@/components/providers/language-provider";

export function CheckoutClient() {
  const { language: lang, localize } = useLanguage();
  const ja = lang === "ja";
  const zh = lang === "zh";
  const es = lang === "es";
  const fr = lang === "fr";
  const de = lang === "de";
  const it = lang === "it";
  const pt = lang === "pt";
  const nl = lang === "nl";
  const ko = lang === "ko";
  const ar = lang === "ar";
  const ru = lang === "ru";
  const tr = lang === "tr";
  const pl = lang === "pl";
  const sv = lang === "sv";
  const hu = lang === "hu";
  const ro = lang === "ro";
  const sk = lang === "sk";
  const bg = lang === "bg";
  const hr = lang === "hr";
  const sl = lang === "sl";
  const lt = lang === "lt";
  const lv = lang === "lv";
  const no = lang === "no";
  const fi = lang === "fi";
  const da = lang === "da";
  const { items, totalPrice } = useCart();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [checkoutError, setCheckoutError] = useState("");
  const [postalLoading, setPostalLoading] = useState(false);
  const router = useRouter();

  const [shipping, setShipping] = useState({
    lastName: "",
    firstName: "",
    postalCode: "",
    prefecture: "",
    city: "",
    address1: "",
    address2: "",
    country: "Japan",
  });

  // All items digital/skill -> no physical shipping needed
  const isAllDigital = items.every(i => i.type === "digital" || i.type === "skill");

  const requiredFields = isAllDigital
    ? []
    : [shipping.lastName, shipping.firstName, shipping.postalCode, shipping.prefecture, shipping.city, shipping.address1];

  const canCheckout = requiredFields.every(v => v.trim().length > 0) && items.length > 0 && !loading;

  useEffect(() => {
    async function init() {
      if (!supabase) {
        setCheckoutError("Shop authentication is not configured in this environment.");
        setLoading(false);
        return;
      }
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!authUser) {
        router.push(localize("/shop/auth/login") + `?next=${localize("/shop/checkout")}`);
        return;
      }
      const profile = await getMyProfile();
      setUser(authUser);
      if (profile) {
        setShipping({
          lastName: profile.last_name || "",
          firstName: profile.first_name || "",
          postalCode: profile.postal_code || "",
          prefecture: profile.prefecture || "",
          city: profile.city || "",
          address1: profile.address_line1 || "",
          address2: profile.address_line2 || "",
          country: profile.country || "Japan",
        });
      }
      setLoading(false);
    }
    init();
  }, [router]);

  const fetchAddress = async () => {
    if (shipping.postalCode.replace(/-/g, "").length < 7) return;
    setPostalLoading(true);
    try {
      const code = shipping.postalCode.replace(/-/g, "");
      const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${code}`);
      const data = await res.json();
      if (data.results?.[0]) {
        setShipping(s => ({
          ...s,
          prefecture: data.results[0].address1,
          city: data.results[0].address2 + data.results[0].address3,
        }));
      }
    } catch {}
    setPostalLoading(false);
  };

  const handleCheckout = async () => {
    setCheckoutError("");
    if (!isAllDigital && !canCheckout) {
      setCheckoutError("Please complete the required shipping fields before continuing.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/shop/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, userId: user?.id, shipping: isAllDigital ? null : shipping }),
      });
      const data = await res.json();
      console.log("[checkout] response:", res.status, data);
      if (data.url) {
        window.location.href = data.url;
        return; // prevent finally from resetting loading
      }
      // Error path
      const msg = data.error || `Server error (${res.status})`;
      setCheckoutError(msg);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      console.error("[checkout] fetch error:", err);
      setCheckoutError(err?.message || "Failed to initiate checkout. Please try again.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full p-4 bg-gray-50 rounded-2xl text-sm font-bold border border-black/5 focus:bg-white focus:border-black/20 focus:outline-none transition-colors";
  const labelClass = "text-[10px] font-black text-gray-400 uppercase tracking-widest rtl:tracking-normal";

  if (loading && !user) return (
    <div className="max-w-4xl mx-auto px-4 py-24 text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto" />
    </div>
  );

  if (!supabase) return (
    <div className="max-w-3xl mx-auto px-4 py-24">
      <div className="rounded-3xl border border-black/10 bg-gray-50 p-8 text-center">
        <h1 className="text-2xl font-black tracking-tight rtl:tracking-normal mb-3">{ja ? "チェックアウトを利用できません" : zh ? "结账暂不可用" : es ? "Compra no disponible" : fr ? "Achat indisponible" : de ? "Kauf nicht verfügbar" : it ? "Acquisto non disponibile" : pt ? "Compra indisponível" : nl ? "Afrekenen niet beschikbaar" : ko ? "결제를 이용할 수 없습니다" : ar ? "الدفع غير متاح" : hu ? "A pénztár nem elérhető" : ro ? "Finalizarea comenzii nu este disponibilă" : sk ? "Dokončenie objednávky nie je dostupné" : bg ? "Завършването на поръчката не е налично" : hr ? "Dovršetak kupnje nije dostupan" : sl ? "Zaključek nakupa ni na voljo" : lt ? "Atsiskaitymas neprieinamas" : lv ? "Norēķināšanās nav pieejama" : no ? "Kassen er ikke tilgjengelig" : fi ? "Kassa ei ole käytettävissä" : da ? "Kassen er ikke tilgængelig" : sv ? "Kassan är inte tillgänglig" : pl ? "Finalizacja zamówienia niedostępna" : tr ? "Ödeme kullanılamıyor" : ru ? "Оформление заказа недоступно" : "Checkout unavailable"}</h1>
        <p className="text-sm font-bold text-gray-500">{checkoutError}</p>
      </div>
    </div>
  );

  if (items.length === 0) { router.push(localize("/shop/cart")); return null; }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <a href={localize("/shop")} className="hover:text-black transition-colors">{ja ? "ショップ" : zh ? "商店" : es ? "Tienda" : fr ? "Boutique" : de ? "Shop" : it ? "Negozio" : pt ? "Loja" : nl ? "Winkel" : ko ? "숍" : ar ? "المتجر" : hu ? "Bolt" : ro ? "Magazin" : sk ? "Obchod" : bg ? "Магазин" : hr ? "Trgovina" : sl ? "Trgovina" : lt ? "Parduotuvė" : lv ? "Veikals" : no ? "Butikk" : fi ? "Kauppa" : da ? "Butik" : sv ? "Butik" : pl ? "Sklep" : tr ? "Mağaza" : ru ? "Магазин" : "Shop"}</a>
        <span>/</span>
        <a href={localize("/shop/cart")} className="hover:text-black transition-colors">{ja ? "カート" : zh ? "购物车" : es ? "Carrito" : fr ? "Panier" : de ? "Warenkorb" : it ? "Carrello" : pt ? "Carrinho" : nl ? "Winkelwagen" : ko ? "장바구니" : ar ? "سلة التسوق" : hu ? "Kosár" : ro ? "Coș" : sk ? "Košík" : bg ? "Количка" : hr ? "Košarica" : sl ? "Košarica" : lt ? "Krepšelis" : lv ? "Grozs" : no ? "Handlevogn" : fi ? "Ostoskori" : da ? "Indkøbskurv" : sv ? "Kundvagn" : pl ? "Koszyk" : tr ? "Sepet" : ru ? "Корзина" : "Cart"}</a>
        <span>/</span>
        <span className="text-black font-medium">{ja ? "チェックアウト" : zh ? "结账" : es ? "Finalizar compra" : fr ? "Finaliser la commande" : de ? "Zur Kasse" : it ? "Vai alla cassa" : pt ? "Ir para o checkout" : nl ? "Afrekenen" : ko ? "결제" : ar ? "الدفع" : hu ? "Pénztár" : ro ? "Finalizare comandă" : sk ? "Dokončenie objednávky" : bg ? "Завършване на поръчката" : hr ? "Dovršetak kupnje" : sl ? "Zaključek nakupa" : lt ? "Atsiskaitymas" : lv ? "Norēķināšanās" : no ? "Kasse" : fi ? "Kassa" : da ? "Kasse" : sv ? "Kassa" : pl ? "Finalizacja zamówienia" : tr ? "Ödeme" : ru ? "Оформление заказа" : "Checkout"}</span>
      </div>

      <h1 className="text-4xl font-black tracking-tight rtl:tracking-normaler mb-10">{ja ? "チェックアウト" : zh ? "结账" : es ? "Finalizar compra" : fr ? "Finaliser la commande" : de ? "Zur Kasse" : it ? "Vai alla cassa" : pt ? "Ir para o checkout" : nl ? "Afrekenen" : ko ? "결제" : ar ? "الدفع" : hu ? "Pénztár" : ro ? "Finalizare comandă" : sk ? "Dokončenie objednávky" : bg ? "Завършване на поръчката" : hr ? "Dovršetak kupnje" : sl ? "Zaključek nakupa" : lt ? "Atsiskaitymas" : lv ? "Norēķināšanās" : no ? "Kasse" : fi ? "Kassa" : da ? "Kasse" : sv ? "Kassa" : pl ? "Finalizacja zamówienia" : tr ? "Ödeme" : ru ? "Оформление заказа" : "Checkout"}</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Forms */}
        <div className="flex-1 space-y-10">

          {/* Digital-only notice */}
          {isAllDigital && (
            <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
              <span className="text-xl">⚡</span>
              <div>
                <p className="font-black text-sm text-blue-800">{ja ? "デジタル納品" : zh ? "数字交付" : es ? "Entrega digital" : fr ? "Livraison numérique" : de ? "Digitale Lieferung" : it ? "Consegna digitale" : pt ? "Entrega digital" : nl ? "Digitale levering" : ko ? "디지털 전달" : ar ? "التسليم الرقمي" : hu ? "Digitális kézbesítés" : ro ? "Livrare digitală" : sk ? "Digitálne doručenie" : bg ? "Дигитална доставка" : hr ? "Digitalna dostava" : sl ? "Digitalna dostava" : lt ? "Skaitmeninis pristatymas" : lv ? "Digitālā piegāde" : no ? "Digital levering" : fi ? "Digitaalinen toimitus" : da ? "Digital levering" : sv ? "Digital leverans" : pl ? "Dostawa cyfrowa" : tr ? "Dijital Teslimat" : ru ? "Цифровая доставка" : "Digital Delivery"}</p>
                <p className="text-xs text-blue-600 mt-0.5">{ja ? "配送先住所は不要です。決済後、コンテンツをメールでお届けします。" : zh ? "无需填写配送地址。付款后，内容将通过邮件发送。" : es ? "No se necesita dirección de envío. El contenido se enviará a tu correo electrónico tras el pago." : fr ? "Aucune adresse de livraison n’est nécessaire. Le contenu sera envoyé à votre adresse e-mail après le paiement." : de ? "Keine Lieferadresse erforderlich. Die Inhalte werden nach der Zahlung an Ihre E-Mail-Adresse gesendet." : it ? "Non è richiesto alcun indirizzo di consegna. I contenuti saranno inviati al tuo indirizzo e-mail dopo il pagamento." : pt ? "Nenhum endereço de entrega é necessário. O conteúdo será enviado para seu e-mail após o pagamento." : nl ? "Geen verzendadres nodig. De inhoud wordt na betaling naar je e-mail gestuurd." : ko ? "배송 주소는 필요하지 않습니다. 결제 후 콘텐츠를 이메일로 보내 드립니다." : ar ? "لا حاجة إلى عنوان شحن. سيتم تسليم المحتوى إلى بريدك الإلكتروني بعد الدفع." : hu ? "Szállítási cím nem szükséges. A tartalmat fizetés után e-mailben küldjük el." : ro ? "Nu este necesară adresa de livrare. Conținutul va fi trimis prin e-mail după plată." : sk ? "Doručovacia adresa nie je potrebná. Obsah ti po zaplatení pošleme e-mailom." : bg ? "Не е необходим адрес за доставка. След плащането ще ти изпратим съдържанието по имейл." : hr ? "Adresa za dostavu nije potrebna. Nakon plaćanja sadržaj ćemo ti poslati e-poštom." : sl ? "Naslov za dostavo ni potreben. Po plačilu ti bomo vsebino poslali po e-pošti." : lt ? "Pristatymo adresas nereikalingas. Po apmokėjimo turinį atsiųsime el. paštu." : lv ? "Piegādes adrese nav nepieciešama. Pēc apmaksas saturu nosūtīsim e-pastā." : no ? "Ingen leveringsadresse nødvendig. Innholdet sendes på e-post etter betaling." : fi ? "Toimitusosoitetta ei tarvita. Sisältö lähetetään sähköpostitse maksun jälkeen." : da ? "Ingen leveringsadresse påkrævet. Indholdet sendes via e-mail efter betalingen." : sv ? "Ingen leveransadress krävs. Innehållet skickas via e-post efter betalningen." : pl ? "Adres wysyłki nie jest wymagany. Treść zostanie wysłana e-mailem po dokonaniu płatności." : tr ? "Teslimat adresi gerekli değildir. İçerik, ödemeden sonra e-posta adresinize gönderilecektir." : ru ? "Адрес доставки не требуется. Контент будет отправлен на вашу электронную почту после оплаты." : "No shipping address required. Content will be delivered to your email after payment."}</p>
              </div>
            </div>
          )}

          {/* Shipping Info */}
          {!isAllDigital && (
            <section className="space-y-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-black text-xs">1</div>
                <h2 className="text-lg font-black uppercase tracking-tight rtl:tracking-normal">{ja ? "配送先情報" : zh ? "配送信息" : es ? "Información de envío" : fr ? "Informations de livraison" : de ? "Versandinformationen" : it ? "Informazioni di spedizione" : pt ? "Informações de envio" : nl ? "Verzendinformatie" : ko ? "배송 정보" : ar ? "معلومات الشحن" : hu ? "Szállítási adatok" : ro ? "Detalii de livrare" : sk ? "Údaje o doručení" : bg ? "Данни за доставка" : hr ? "Podaci za dostavu" : sl ? "Podatki za dostavo" : lt ? "Pristatymo informacija" : lv ? "Piegādes informācija" : no ? "Leveringsdetaljer" : fi ? "Toimitustiedot" : da ? "Fragtoplysninger" : sv ? "Fraktinformation" : pl ? "Informacje o wysyłce" : tr ? "Teslimat Bilgileri" : ru ? "Информация о доставке" : "Shipping Information"}</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className={labelClass}>{ja ? "姓" : zh ? "姓" : es ? "Apellidos" : fr ? "Nom de famille" : de ? "Nachname" : it ? "Cognome" : pt ? "Sobrenome" : nl ? "Achternaam" : ko ? "성" : ar ? "اسم العائلة" : hu ? "Vezetéknév" : ro ? "Nume de familie" : sk ? "Priezvisko" : bg ? "Фамилия" : hr ? "Prezime" : sl ? "Priimek" : lt ? "Pavardė" : lv ? "Uzvārds" : no ? "Etternavn" : fi ? "Sukunimi" : da ? "Efternavn" : sv ? "Efternamn" : pl ? "Nazwisko" : tr ? "Soyadı" : ru ? "Фамилия" : "Last Name"} <span className="text-red-400">*</span></label>
                  <input type="text" value={shipping.lastName}
                    onChange={e => setShipping({ ...shipping, lastName: e.target.value })}
                    className={inputClass} placeholder="Yamada" />
                </div>
                <div className="space-y-1.5">
                  <label className={labelClass}>{ja ? "名" : zh ? "名" : es ? "Nombre" : fr ? "Prénom" : de ? "Vorname" : it ? "Nome" : pt ? "Nome" : nl ? "Voornaam" : ko ? "이름" : ar ? "الاسم الأول" : hu ? "Keresztnév" : ro ? "Prenume" : sk ? "Meno" : bg ? "Име" : hr ? "Ime" : sl ? "Ime" : lt ? "Vardas" : lv ? "Vārds" : no ? "Fornavn" : fi ? "Etunimi" : da ? "Fornavn" : sv ? "Förnamn" : pl ? "Imię" : tr ? "Ad" : ru ? "Имя" : "First Name"} <span className="text-red-400">*</span></label>
                  <input type="text" value={shipping.firstName}
                    onChange={e => setShipping({ ...shipping, firstName: e.target.value })}
                    className={inputClass} placeholder="Taro" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>{ja ? "郵便番号" : zh ? "邮政编码" : es ? "Código postal" : fr ? "Code postal" : de ? "Postleitzahl" : it ? "Codice postale" : pt ? "Código postal" : nl ? "Postcode" : ko ? "우편번호" : ar ? "الرمز البريدي" : hu ? "Irányítószám" : ro ? "Cod poștal" : sk ? "PSČ" : bg ? "Пощенски код" : hr ? "Poštanski broj" : sl ? "Poštna številka" : lt ? "Pašto kodas" : lv ? "Pasta indekss" : no ? "Postnummer" : fi ? "Postinumero" : da ? "Postnummer" : sv ? "Postnummer" : pl ? "Kod pocztowy" : tr ? "Posta Kodu" : ru ? "Почтовый индекс" : "Postal Code"} <span className="text-red-400">*</span></label>
                <div className="flex gap-2">
                  <input type="text" value={shipping.postalCode}
                    onChange={e => setShipping({ ...shipping, postalCode: e.target.value.replace(/[^0-9-]/g, "").slice(0, 8) })}
                    onBlur={fetchAddress}
                    className={inputClass + " flex-1"} placeholder="1234567" maxLength={8} />
                  <button onClick={fetchAddress} disabled={shipping.postalCode.replace(/-/g, "").length < 7 || postalLoading}
                    className="px-4 py-3 bg-black text-white rounded-2xl text-xs font-bold hover:bg-gray-900 disabled:opacity-40 whitespace-nowrap">
                    {postalLoading ? "..." : ja ? "自動入力" : zh ? "自动填写" : es ? "Autocompletar" : fr ? "Remplissage automatique" : de ? "Automatisch ausfüllen" : it ? "Compila automaticamente" : pt ? "Preencher automaticamente" : nl ? "Automatisch invullen" : ko ? "자동 입력" : ar ? "تعبئة تلقائية" : hu ? "Automatikus kitöltés" : ro ? "Completare automată" : sk ? "Automatické vyplnenie" : bg ? "Автоматично попълване" : hr ? "Automatsko popunjavanje" : sl ? "Samodejno izpolnjevanje" : lt ? "Automatinis užpildymas" : lv ? "Automātiskā aizpildīšana" : no ? "Fyll ut automatisk" : fi ? "Täytä automaattisesti" : da ? "Udfyld automatisk" : sv ? "Fyll i automatiskt" : pl ? "Wypełnij automatycznie" : tr ? "Otomatik Doldur" : ru ? "Автозаполнение" : "Auto-fill"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className={labelClass}>{ja ? "都道府県" : zh ? "都道府县" : es ? "Prefectura" : fr ? "Préfecture" : de ? "Präfektur" : it ? "Prefettura" : pt ? "Província" : nl ? "Provincie" : ko ? "도도부현" : ar ? "المحافظة" : hu ? "Prefektúra" : ro ? "Prefectură" : sk ? "Prefektúra" : bg ? "Префектура" : hr ? "Prefektura" : sl ? "Prefektura" : lt ? "Prefektūra" : lv ? "Prefektūra" : no ? "Prefektur" : fi ? "Prefektuuri" : da ? "Præfektur" : sv ? "Prefektur" : pl ? "Prefektura" : tr ? "İl / Bölge" : ru ? "Префектура / регион" : "Prefecture"} <span className="text-red-400">*</span></label>
                  <input type="text" value={shipping.prefecture}
                    onChange={e => setShipping({ ...shipping, prefecture: e.target.value })}
                    className={inputClass} placeholder="Tokyo" />
                </div>
                <div className="space-y-1.5">
                  <label className={labelClass}>{ja ? "市区町村" : zh ? "市／区" : es ? "Ciudad" : fr ? "Ville" : de ? "Stadt" : it ? "Città" : pt ? "Cidade" : nl ? "Stad" : ko ? "시/군/구" : ar ? "المدينة" : hu ? "Város" : ro ? "Oraș" : sk ? "Mesto" : bg ? "Град" : hr ? "Grad" : sl ? "Mesto" : lt ? "Miestas" : lv ? "Pilsēta" : no ? "By" : fi ? "Kaupunki" : da ? "By" : sv ? "Stad" : pl ? "Miasto" : tr ? "Şehir" : ru ? "Город" : "City"} <span className="text-red-400">*</span></label>
                  <input type="text" value={shipping.city}
                    onChange={e => setShipping({ ...shipping, city: e.target.value })}
                    className={inputClass} placeholder="Shibuya-ku" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>{ja ? "住所1" : zh ? "地址 1" : es ? "Dirección (línea 1)" : fr ? "Adresse (ligne 1)" : de ? "Adresse (Zeile 1)" : it ? "Indirizzo (riga 1)" : pt ? "Endereço (linha 1)" : nl ? "Adres (regel 1)" : ko ? "주소 1" : ar ? "العنوان 1" : hu ? "Cím 1. sor" : ro ? "Adresă, linia 1" : sk ? "Adresa, riadok 1" : bg ? "Адрес, ред 1" : hr ? "Adresa, redak 1" : sl ? "Naslov, vrstica 1" : lt ? "Adresas, 1 eilutė" : lv ? "Adrese, 1. rinda" : no ? "Adresselinje 1" : fi ? "Osoiterivi 1" : da ? "Adresselinje 1" : sv ? "Adressrad 1" : pl ? "Adres, linia 1" : tr ? "Adres Satırı 1" : ru ? "Адрес, строка 1" : "Address Line 1"} <span className="text-red-400">*</span></label>
                <input type="text" value={shipping.address1}
                  onChange={e => setShipping({ ...shipping, address1: e.target.value })}
                  className={inputClass} placeholder="1-2-3 Shinjuku" />
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>{ja ? "住所2" : zh ? "地址 2" : es ? "Dirección (línea 2)" : fr ? "Adresse (ligne 2)" : de ? "Adresse (Zeile 2)" : it ? "Indirizzo (riga 2)" : pt ? "Endereço (linha 2)" : nl ? "Adres (regel 2)" : ko ? "주소 2" : ar ? "العنوان 2" : hu ? "Cím 2. sor" : ro ? "Adresă, linia 2" : sk ? "Adresa, riadok 2" : bg ? "Адрес, ред 2" : hr ? "Adresa, redak 2" : sl ? "Naslov, vrstica 2" : lt ? "Adresas, 2 eilutė" : lv ? "Adrese, 2. rinda" : no ? "Adresselinje 2" : fi ? "Osoiterivi 2" : da ? "Adresselinje 2" : sv ? "Adressrad 2" : pl ? "Adres, linia 2" : tr ? "Adres Satırı 2" : ru ? "Адрес, строка 2" : "Address Line 2"} <span className="text-gray-300">{ja ? "(任意)" : zh ? "（可选）" : es ? "(opcional)" : fr ? "(facultatif)" : de ? "(optional)" : it ? "(facoltativo)" : pt ? "(opcional)" : nl ? "(optioneel)" : ko ? "(선택 사항)" : ar ? "(اختياري)" : hu ? "(nem kötelező)" : ro ? "(opțional)" : sk ? "(voliteľné)" : bg ? "(по избор)" : hr ? "(neobavezno)" : sl ? "(neobvezno)" : lt ? "(neprivaloma)" : lv ? "(nav obligāti)" : no ? "(valgfritt)" : fi ? "(valinnainen)" : da ? "(valgfrit)" : sv ? "(valfritt)" : pl ? "(opcjonalnie)" : tr ? "(isteğe bağlı)" : ru ? "(необязательно)" : "(Optional)"}</span></label>
                <input type="text" value={shipping.address2}
                  onChange={e => setShipping({ ...shipping, address2: e.target.value })}
                  className={inputClass} placeholder="Room 101" />
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>{ja ? "国" : zh ? "国家" : es ? "País" : fr ? "Pays" : de ? "Land" : it ? "Paese" : pt ? "País" : nl ? "Land" : ko ? "국가" : ar ? "الدولة" : hu ? "Ország" : ro ? "Țară" : sk ? "Krajina" : bg ? "Държава" : hr ? "Država" : sl ? "Država" : lt ? "Šalis" : lv ? "Valsts" : no ? "Land" : fi ? "Maa" : da ? "Land" : sv ? "Land" : pl ? "Kraj" : tr ? "Ülke" : ru ? "Страна" : "Country"} <span className="text-red-400">*</span></label>
                <select value={shipping.country}
                  onChange={e => setShipping({ ...shipping, country: e.target.value })}
                  className={inputClass + " bg-gray-50 appearance-none"}>
                  {["Japan","United States","United Kingdom","Australia","Canada","France","Germany","Italy","Spain","Netherlands","Belgium","Singapore","China","South Korea","Taiwan","Hong Kong","Other"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </section>
          )}

          {/* Payment */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-black text-xs">{isAllDigital ? "1" : "2"}</div>
              <h2 className="text-lg font-black uppercase tracking-tight rtl:tracking-normal">{ja ? "お支払い" : zh ? "支付" : es ? "Pago" : fr ? "Paiement" : de ? "Zahlung" : it ? "Pagamento" : pt ? "Pagamento" : nl ? "Betaling" : ko ? "결제" : ar ? "الدفع" : hu ? "Fizetés" : ro ? "Plată" : sk ? "Platba" : bg ? "Плащане" : hr ? "Plaćanje" : sl ? "Plačilo" : lt ? "Mokėjimas" : lv ? "Maksājums" : no ? "Betaling" : fi ? "Maksu" : da ? "Betaling" : sv ? "Betalning" : pl ? "Płatność" : tr ? "Ödeme" : ru ? "Оплата" : "Payment"}</h2>
            </div>
            <div className="p-6 border border-black/10 rounded-2xl bg-gray-50 flex items-center gap-4">
              <span className="text-3xl">💳</span>
              <div>
                <p className="font-bold text-sm">{ja ? "Stripe セキュアチェックアウト" : zh ? "Stripe 安全结账" : es ? "Compra segura con Stripe" : fr ? "Paiement sécurisé avec Stripe" : de ? "Sichere Zahlung mit Stripe" : it ? "Pagamento sicuro con Stripe" : pt ? "Pagamento seguro com Stripe" : nl ? "Veilig betalen met Stripe" : ko ? "Stripe 안전 결제" : ar ? "دفع آمن عبر Stripe" : hu ? "Biztonságos Stripe-fizetés" : ro ? "Plată securizată prin Stripe" : sk ? "Bezpečná platba cez Stripe" : bg ? "Сигурно плащане чрез Stripe" : hr ? "Sigurno plaćanje putem Stripea" : sl ? "Varno plačilo prek Stripea" : lt ? "Saugus mokėjimas per Stripe" : lv ? "Drošs maksājums, izmantojot Stripe" : no ? "Sikker Stripe-betaling" : fi ? "Turvallinen Stripe-maksu" : da ? "Sikker Stripe-betaling" : sv ? "Säker Stripe-betalning" : pl ? "Bezpieczna finalizacja zamówienia Stripe" : tr ? "Stripe Güvenli Ödeme" : ru ? "Безопасная оплата Stripe" : "Stripe Secure Checkout"}</p>
                <p className="text-xs text-gray-400 mt-0.5">{ja ? "クレジットカード、Apple Pay、Google Pay など" : zh ? "信用卡、Apple Pay、Google Pay 等" : es ? "Tarjeta de crédito, Apple Pay, Google Pay y más" : fr ? "Carte bancaire, Apple Pay, Google Pay et plus" : de ? "Kreditkarte, Apple Pay, Google Pay und mehr" : it ? "Carta di credito, Apple Pay, Google Pay e altro" : pt ? "Cartão de crédito, Apple Pay, Google Pay e mais" : nl ? "Creditcard, Apple Pay, Google Pay en meer" : ko ? "신용카드, Apple Pay, Google Pay 등" : ar ? "بطاقة ائتمان وApple Pay وGoogle Pay والمزيد" : hu ? "Hitelkártya, Apple Pay, Google Pay és egyebek" : ro ? "Card de credit, Apple Pay, Google Pay și altele" : sk ? "Kreditná karta, Apple Pay, Google Pay a ďalšie" : bg ? "Кредитна карта, Apple Pay, Google Pay и други" : hr ? "Kreditna kartica, Apple Pay, Google Pay i drugo" : sl ? "Kreditna kartica, Apple Pay, Google Pay in drugo" : lt ? "Kreditinė kortelė, Apple Pay, Google Pay ir kt." : lv ? "Kredītkarte, Apple Pay, Google Pay u. c." : no ? "Kredittkort, Apple Pay, Google Pay og mer" : fi ? "Luottokortti, Apple Pay, Google Pay ja muuta" : da ? "Kreditkort, Apple Pay, Google Pay med mere" : sv ? "Kreditkort, Apple Pay, Google Pay med mera" : pl ? "Karta kredytowa, Apple Pay, Google Pay i inne" : tr ? "Kredi kartı, Apple Pay, Google Pay ve daha fazlası" : ru ? "Банковские карты, Apple Pay, Google Pay и другие способы" : "Credit card, Apple Pay, Google Pay and more"}</p>
              </div>
            </div>
            {checkoutError && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
                {checkoutError}
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="w-full lg:w-[380px]">
          <div className="bg-black text-white rounded-3xl p-8 shadow-2xl sticky top-8">
            <h2 className="text-base font-black uppercase tracking-widest rtl:tracking-normal mb-6">{ja ? "注文内容" : zh ? "订单内容" : es ? "Resumen del pedido" : fr ? "Récapitulatif de la commande" : de ? "Bestellübersicht" : it ? "Riepilogo dell’ordine" : pt ? "Resumo do pedido" : nl ? "Besteloverzicht" : ko ? "주문 내역" : ar ? "ملخص الطلب" : hu ? "Rendelés összesítése" : ro ? "Rezumatul comenzii" : sk ? "Zhrnutie objednávky" : bg ? "Обобщение на поръчката" : hr ? "Sažetak narudžbe" : sl ? "Povzetek naročila" : lt ? "Užsakymo santrauka" : lv ? "Pasūtījuma kopsavilkums" : no ? "Ordresammendrag" : fi ? "Tilauksen yhteenveto" : da ? "Ordreoversigt" : sv ? "Ordersammanfattning" : pl ? "Podsumowanie zamówienia" : tr ? "Sipariş Özeti" : ru ? "Сводка заказа" : "Order Summary"}</h2>

            <div className="space-y-4 mb-8 max-h-[280px] overflow-y-auto">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-start gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {item.image_url ? (
                      <img src={item.image_url} alt={(ja || zh) ? item.name_ja || item.name_en : item.name_en} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-white/10 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="font-bold text-sm leading-tight truncate">{(ja || zh) ? item.name_ja || item.name_en : item.name_en}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest rtl:tracking-normal mt-0.5">
                        {item.type} · {ja ? "数量" : zh ? "数量" : es ? "Cant." : fr ? "Qté" : de ? "Anz." : it ? "Qtà" : pt ? "Qtd." : nl ? "Aantal" : ko ? "수량" : ar ? "الكمية" : hu ? "Mennyiség" : ro ? "Cantitate" : sk ? "Množstvo" : bg ? "Количество" : hr ? "Količina" : sl ? "Količina" : lt ? "Kiekis" : lv ? "Daudzums" : no ? "Antall" : fi ? "Määrä" : da ? "Antal" : sv ? "Antal" : pl ? "Ilość" : tr ? "Adet" : ru ? "Кол-во" : "Qty"} {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-black text-sm shrink-0">&yen;{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-white/10 mb-8">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest rtl:tracking-normal">{ja ? "小計" : zh ? "小计" : es ? "Subtotal" : fr ? "Sous-total" : de ? "Zwischensumme" : it ? "Subtotale" : pt ? "Subtotal" : nl ? "Subtotaal" : ko ? "소계" : ar ? "المجموع الفرعي" : hu ? "Részösszeg" : ro ? "Subtotal" : sk ? "Medzisúčet" : bg ? "Междинна сума" : hr ? "Međuzbroj" : sl ? "Vmesni seštevek" : lt ? "Tarpinė suma" : lv ? "Starpsumma" : no ? "Delsum" : fi ? "Välisumma" : da ? "Subtotal" : sv ? "Delsumma" : pl ? "Suma częściowa" : tr ? "Ara Toplam" : ru ? "Сумма товаров" : "Subtotal"}</span>
                <span className="font-bold text-gray-200">&yen;{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest rtl:tracking-normal">{ja ? "送料" : zh ? "运费" : es ? "Envío" : fr ? "Livraison" : de ? "Versand" : it ? "Spedizione" : pt ? "Envio" : nl ? "Verzending" : ko ? "배송비" : ar ? "الشحن" : hu ? "Szállítás" : ro ? "Livrare" : sk ? "Doručenie" : bg ? "Доставка" : hr ? "Dostava" : sl ? "Dostava" : lt ? "Pristatymas" : lv ? "Piegāde" : no ? "Levering" : fi ? "Toimitus" : da ? "Fragt" : sv ? "Frakt" : pl ? "Wysyłka" : tr ? "Kargo" : ru ? "Доставка" : "Shipping"}</span>
                <span className="font-bold text-green-400">{isAllDigital ? "N/A" : ja ? "無料" : zh ? "免费" : es ? "GRATIS" : fr ? "GRATUIT" : de ? "KOSTENLOS" : it ? "GRATUITO" : pt ? "GRÁTIS" : nl ? "GRATIS" : ko ? "무료" : ar ? "مجاني" : hu ? "INGYENES" : ro ? "GRATUIT" : sk ? "ZADARMO" : bg ? "БЕЗПЛАТНО" : hr ? "BESPLATNO" : sl ? "BREZPLAČNO" : lt ? "NEMOKAMAI" : lv ? "BEZ MAKSAS" : no ? "GRATIS" : fi ? "ILMAINEN" : da ? "GRATIS" : sv ? "GRATIS" : pl ? "GRATIS" : tr ? "ÜCRETSİZ" : ru ? "БЕСПЛАТНО" : "FREE"}</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="font-black text-lg uppercase tracking-tight rtl:tracking-normal">{ja ? "合計" : zh ? "总计" : es ? "Total" : fr ? "Total" : de ? "Gesamt" : it ? "Totale" : pt ? "Total" : nl ? "Totaal" : ko ? "합계" : ar ? "الإجمالي" : hu ? "Összesen" : ro ? "Total" : sk ? "Celkom" : bg ? "Общо" : hr ? "Ukupno" : sl ? "Skupaj" : lt ? "Iš viso" : lv ? "Kopā" : no ? "Totalt" : fi ? "Yhteensä" : da ? "Total" : sv ? "Totalt" : pl ? "Razem" : tr ? "Toplam" : ru ? "Итого" : "Total"}</span>
                <span className="font-black text-3xl">&yen;{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button onClick={handleCheckout} disabled={!isAllDigital && !canCheckout}
              className="w-full py-5 bg-white text-black rounded-2xl font-black text-sm hover:bg-gray-100 transition-all shadow-lg active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed">
              {loading ? (ja ? "移動中..." : zh ? "正在跳转..." : es ? "Redirigiendo..." : fr ? "Redirection..." : de ? "Weiterleitung..." : it ? "Reindirizzamento..." : pt ? "Redirecionando..." : nl ? "Doorverwijzen..." : ko ? "이동 중..." : ar ? "جارٍ التحويل..." : hu ? "Átirányítás..." : ro ? "Redirecționare..." : sk ? "Presmerovanie..." : bg ? "Пренасочване..." : hr ? "Preusmjeravanje..." : sl ? "Preusmerjanje..." : lt ? "Peradresuojama..." : lv ? "Tiek novirzīts..." : no ? "Omdirigerer..." : fi ? "Ohjataan uudelleen..." : da ? "Omdirigerer..." : sv ? "Omdirigerar..." : pl ? "Przekierowywanie..." : tr ? "Yönlendiriliyor..." : ru ? "Перенаправление..." : "Redirecting...") : ja ? `¥${totalPrice.toLocaleString()} を支払う` : zh ? `支付 ¥${totalPrice.toLocaleString()}` : es ? `Pagar ¥${totalPrice.toLocaleString()}` : fr ? `Payer ¥${totalPrice.toLocaleString()}` : de ? `¥${totalPrice.toLocaleString()} zahlen` : it ? `Paga ¥${totalPrice.toLocaleString()}` : pt ? `Pagar ¥${totalPrice.toLocaleString()}` : nl ? `Betalen ¥${totalPrice.toLocaleString()}` : ko ? `¥${totalPrice.toLocaleString()} 결제하기` : ar ? `ادفع ¥${totalPrice.toLocaleString()}` : hu ? `Fizetendő: ¥${totalPrice.toLocaleString()}` : ro ? `De plătit: ¥${totalPrice.toLocaleString()}` : sk ? `Na zaplatenie: ¥${totalPrice.toLocaleString()}` : bg ? `За плащане: ¥${totalPrice.toLocaleString()}` : hr ? `Za plaćanje: ¥${totalPrice.toLocaleString()}` : sl ? `Plačaj: ¥${totalPrice.toLocaleString()}` : lt ? `Mokėti: ¥${totalPrice.toLocaleString()}` : lv ? `Maksāt: ¥${totalPrice.toLocaleString()}` : no ? `Betal ¥${totalPrice.toLocaleString()}` : fi ? `Maksa ¥${totalPrice.toLocaleString()}` : da ? `Betal ¥${totalPrice.toLocaleString()}` : sv ? `Betala ¥${totalPrice.toLocaleString()}` : pl ? `Zapłać ¥${totalPrice.toLocaleString()}` : tr ? `¥${totalPrice.toLocaleString()} Öde` : ru ? `Оплатить ¥${totalPrice.toLocaleString()}` : `Pay ¥${totalPrice.toLocaleString()}`}
            </button>

            <p className="text-[10px] text-center text-gray-500 font-bold mt-5 uppercase tracking-widest rtl:tracking-normal">
              {ja ? "Stripe による安全な決済" : zh ? "由 Stripe 提供安全支付" : es ? "Protegido por Stripe" : fr ? "Protégé par Stripe" : de ? "Gesichert durch Stripe" : it ? "Protetto da Stripe" : pt ? "Protegido pela Stripe" : nl ? "Beveiligd door Stripe" : ko ? "Stripe로 보호됨" : ar ? "محمي بواسطة Stripe" : hu ? "A Stripe biztosítja" : ro ? "Securizat de Stripe" : sk ? "Zabezpečené službou Stripe" : bg ? "Защитено от Stripe" : hr ? "Zaštićeno Stripeom" : sl ? "Zaščiteno s Stripeom" : lt ? "Apsaugota Stripe" : lv ? "Aizsargā Stripe" : no ? "Sikret av Stripe" : fi ? "Stripen suojaama" : da ? "Beskyttet af Stripe" : sv ? "Skyddat av Stripe" : pl ? "Zabezpieczone przez Stripe" : tr ? "Stripe ile korunmaktadır" : ru ? "Защищено Stripe" : "Secured by Stripe"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
