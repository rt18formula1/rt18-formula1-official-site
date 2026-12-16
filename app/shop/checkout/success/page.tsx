"use client";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/shop/cart-context";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

export default function SuccessPage() {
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
  const { clearCart, items, totalPrice } = useCart();
  const cleared = useRef(false);
  const [purchasedItems, setPurchasedItems] = useState<typeof items>([]);
  const [purchasedTotal, setPurchasedTotal] = useState(0);

  useEffect(() => {
    if (!cleared.current) {
      cleared.current = true;
      // Capture before clearing
      setPurchasedItems([...items]);
      setPurchasedTotal(totalPrice);
      clearCart();
      // Belt-and-suspenders: directly nuke localStorage in case state update races
      try { localStorage.removeItem("rt18_cart"); } catch {}
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-24">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="text-6xl mb-6">🏆</div>
        <h1 className="text-4xl font-black tracking-tight rtl:tracking-normaler mb-4">{ja ? "お支払いが完了しました！" : zh ? "支付完成！" : es ? "¡Pago completado!" : fr ? "Paiement effectué !" : de ? "Zahlung erfolgreich!" : it ? "Pagamento riuscito!" : pt ? "Pagamento realizado!" : nl ? "Betaling geslaagd!" : ko ? "결제가 완료되었습니다!" : ar ? "اكتمل الدفع بنجاح!" : hu ? "A fizetés sikeres!" : ro ? "Plata a fost efectuată cu succes!" : sk ? "Platba prebehla úspešne!" : bg ? "Плащането беше успешно!" : hr ? "Plaćanje je uspjelo!" : sl ? "Plačilo je uspelo!" : lt ? "Mokėjimas sėkmingas!" : lv ? "Maksājums veiksmīgs!" : no ? "Betalingen er fullført!" : fi ? "Maksu on suoritettu!" : da ? "Betalingen er gennemført!" : sv ? "Betalningen genomfördes!" : pl ? "Płatność zakończona pomyślnie!" : tr ? "Ödeme Başarılı!" : ru ? "Оплата прошла успешно!" : "Payment Successful!"}</h1>
        <p className="text-gray-500 max-w-sm mx-auto text-sm leading-relaxed">
          {ja
            ? "ご購入ありがとうございました。ご注文を受け付け、処理を進めています。確認メールを送信しましたのでご確認ください。" : zh ? "感谢您的购买。我们已收到订单并正在处理，确认邮件已发送，请查收。"
            : es ? "Gracias por tu compra. Hemos recibido tu pedido y lo estamos procesando. Te hemos enviado un correo de confirmación." : fr ? "Merci pour votre achat. Nous avons bien reçu votre commande et nous la traitons. Un e-mail de confirmation vous a été envoyé." : de ? "Vielen Dank für Ihren Einkauf. Wir haben Ihre Bestellung erhalten und bearbeiten sie. Eine Bestätigungs-E-Mail wurde an Sie gesendet." : it ? "Grazie per il tuo acquisto. Abbiamo ricevuto il tuo ordine e lo stiamo elaborando. Ti è stata inviata un’e-mail di conferma." : pt ? "Obrigado pela sua compra. Recebemos seu pedido e estamos processando. Um e-mail de confirmação foi enviado para você." : nl ? "Bedankt voor je aankoop. We hebben je bestelling ontvangen en verwerken deze. Er is een bevestigingsmail naar je gestuurd." : ko ? "구매해 주셔서 감사합니다. 주문을 접수하여 처리 중입니다. 확인 메일을 보내 드렸으니 확인해 주세요." : ar ? "شكرًا لشرائك. لقد استلمنا طلبك ونقوم بمعالجته. تم إرسال رسالة تأكيد إلى بريدك الإلكتروني، يرجى التحقق منها." : hu ? "Köszönjük a vásárlást. Rendelésedet megkaptuk, és feldolgozzuk. A visszaigazolást elküldtük az e-mail-címedre." : ro ? "Îți mulțumim pentru achiziție. Am primit comanda ta și o procesăm. Confirmarea a fost trimisă la adresa ta de e-mail." : sk ? "Ďakujeme za nákup. Tvoju objednávku sme prijali a spracúvame ju. Potvrdenie sme ti poslali e-mailom." : bg ? "Благодарим за покупката. Получихме поръчката ти и я обработваме. Изпратихме потвърждение на имейла ти." : hr ? "Hvala na kupnji. Primili smo tvoju narudžbu i obrađujemo je. Poslali smo potvrdu na tvoju e-poštu." : sl ? "Hvala za nakup. Prejeli smo tvoje naročilo in ga obdelujemo. Potrditev smo poslali na tvoj e-poštni naslov." : lt ? "Ačiū už pirkimą. Gavome tavo užsakymą ir jį apdorojame. Patvirtinimą išsiuntėme tavo el. pašto adresu." : lv ? "Paldies par pirkumu. Saņēmām tavu pasūtījumu un to apstrādājam. Apstiprinājumu nosūtījām uz tavu e-pasta adresi." : no ? "Takk for kjøpet. Vi har mottatt bestillingen din og behandler den. En bekreftelse er sendt til e-postadressen din." : fi ? "Kiitos ostoksestasi. Olemme vastaanottaneet tilauksesi ja käsittelemme sitä. Vahvistus on lähetetty sähköpostiosoitteeseesi." : da ? "Tak for dit køb. Vi har modtaget din bestilling og behandler den. En bekræftelse er sendt til din e-mailadresse." : sv ? "Tack för ditt köp. Vi har tagit emot din beställning och behandlar den. En bekräftelse har skickats till din e-postadress." : pl ? "Dziękujemy za zakup. Otrzymaliśmy Twoje zamówienie i je przetwarzamy. Potwierdzenie zostało wysłane na Twój adres e-mail." : tr ? "Satın aldığınız için teşekkür ederiz. Siparişinizi aldık ve işleme koyuyoruz. Gelen kutunuza bir onay e-postası gönderildi." : ru ? "Спасибо за покупку. Мы получили ваш заказ и обрабатываем его. Письмо с подтверждением отправлено на вашу почту." : "Thank you for your purchase. We've received your order and are processing it. A confirmation email has been sent to your inbox."}
        </p>
      </div>

      {/* Purchased items summary */}
      {purchasedItems.length > 0 && (
        <div className="bg-gray-50 rounded-3xl p-6 mb-10 border border-black/5">
          <h2 className="text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-5">{ja ? "注文内容" : zh ? "订单内容" : es ? "Resumen del pedido" : fr ? "Récapitulatif de la commande" : de ? "Bestellübersicht" : it ? "Riepilogo dell’ordine" : pt ? "Resumo do pedido" : nl ? "Besteloverzicht" : ko ? "주문 내역" : ar ? "ملخص الطلب" : hu ? "Rendelés összesítése" : ro ? "Rezumatul comenzii" : sk ? "Zhrnutie objednávky" : bg ? "Обобщение на поръчката" : hr ? "Sažetak narudžbe" : sl ? "Povzetek naročila" : lt ? "Užsakymo santrauka" : lv ? "Pasūtījuma kopsavilkums" : no ? "Ordresammendrag" : fi ? "Tilauksen yhteenveto" : da ? "Ordreoversigt" : sv ? "Ordersammanfattning" : pl ? "Podsumowanie zamówienia" : tr ? "Sipariş Özeti" : ru ? "Сводка заказа" : "Order Summary"}</h2>
          <div className="space-y-4">
            {purchasedItems.map(item => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-black/5 shrink-0">
                  {item.image_url ? (
                    <img src={item.image_url} alt={(ja || zh) ? item.name_ja || item.name_en : item.name_en} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[8px] font-black text-gray-300">
                      {(item.type || "").toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">{(ja || zh) ? item.name_ja || item.name_en : item.name_en}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest rtl:tracking-normal mt-0.5">
                    {item.type} · {ja ? "数量" : zh ? "数量" : es ? "Cant." : fr ? "Qté" : de ? "Anz." : it ? "Qtà" : pt ? "Qtd." : nl ? "Aantal" : ko ? "수량" : ar ? "الكمية" : hu ? "Mennyiség" : ro ? "Cantitate" : sk ? "Množstvo" : bg ? "Количество" : hr ? "Količina" : sl ? "Količina" : lt ? "Kiekis" : lv ? "Daudzums" : no ? "Antall" : fi ? "Määrä" : da ? "Antal" : sv ? "Antal" : pl ? "Ilość" : tr ? "Adet" : ru ? "Кол-во" : "Qty"} {item.quantity}
                  </p>
                </div>
                <p className="font-black text-sm shrink-0">&yen;{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-black/8 flex justify-between items-center">
            <span className="text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-500">{ja ? "お支払い合計" : zh ? "支付总额" : es ? "Total pagado" : fr ? "Total payé" : de ? "Gesamtbetrag" : it ? "Importo totale" : pt ? "Valor total" : nl ? "Totaalbedrag" : ko ? "총 결제 금액" : ar ? "إجمالي المبلغ المدفوع" : hu ? "Fizetett összesen" : ro ? "Total plătit" : sk ? "Zaplatené celkom" : bg ? "Общо платено" : hr ? "Ukupno plaćeno" : sl ? "Skupaj plačano" : lt ? "Iš viso sumokėta" : lv ? "Kopā samaksāts" : no ? "Totalt betalt" : fi ? "Maksettu yhteensä" : da ? "Total betalt" : sv ? "Totalt betalt" : pl ? "Łącznie zapłacono" : tr ? "Ödenen Toplam" : ru ? "Итого оплачено" : "Total Paid"}</span>
            <span className="font-black text-xl">&yen;{purchasedTotal.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Next steps */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div className="text-center p-4 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-2">📧</div>
          <p className="text-xs font-bold text-gray-600">{ja ? "注文確認メールをご確認ください" : zh ? "请查收订单确认邮件" : es ? "Revisa tu correo para ver la confirmación del pedido" : fr ? "Vérifiez votre boîte e-mail pour la confirmation de commande" : de ? "Bitte prüfen Sie Ihr E-Mail-Postfach auf die Bestellbestätigung" : it ? "Controlla la tua casella e-mail per la conferma dell’ordine" : pt ? "Verifique seu e-mail para a confirmação do pedido" : nl ? "Controleer je e-mail voor de bestelbevestiging" : ko ? "주문 확인 메일을 확인해 주세요" : ar ? "تحقق من بريدك الإلكتروني لرسالة تأكيد الطلب" : hu ? "Ellenőrizd az e-mailjeid között a rendelés-visszaigazolást" : ro ? "Verifică e-mailul pentru confirmarea comenzii" : sk ? "Skontroluj si e-mail s potvrdením objednávky" : bg ? "Провери имейла си за потвърждение на поръчката" : hr ? "Provjeri svoju e-poštu za potvrdu narudžbe" : sl ? "Preveri svojo e-pošto za potrditev naročila" : lt ? "Užsakymo patvirtinimo ieškok savo el. pašte" : lv ? "Pasūtījuma apstiprinājumu meklē savā e-pastā" : no ? "Sjekk e-posten din for ordrebekreftelsen" : fi ? "Tarkista tilausvahvistus sähköpostistasi" : da ? "Tjek ordrebekræftelsen i din indbakke" : sv ? "Kontrollera orderbekräftelsen i din inkorg" : pl ? "Sprawdź potwierdzenie zamówienia w swojej skrzynce e-mail" : tr ? "Sipariş onayı e-postanıza gönderildi" : ru ? "Подтверждение заказа отправлено на вашу почту" : "Check your email for the order confirmation"}</p>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-2">📦</div>
          <p className="text-xs font-bold text-gray-600">{ja ? "マイページで注文状況を確認できます" : zh ? "可在我的页面查看订单状态" : es ? "Consulta el estado de tu pedido en Mi página" : fr ? "Consultez l’état de votre commande dans Mon compte" : de ? "Verfolgen Sie den Status Ihrer Bestellung unter „Mein Konto“" : it ? "Segui lo stato del tuo ordine in «Il mio account»" : pt ? "Acompanhe o status do seu pedido em «Minha conta»" : nl ? "Volg de status van je bestelling in «Mijn account»" : ko ? "마이페이지에서 주문 상태를 확인하실 수 있습니다" : ar ? "يمكنك متابعة حالة طلبك من صفحتي" : hu ? "Ellenőrizd a rendelés állapotát a Fiókom menüben" : ro ? "Verifică starea comenzii în Contul meu" : sk ? "Stav objednávky si skontroluj v časti Môj účet" : bg ? "Провери статуса на поръчката в „Моят акаунт“" : hr ? "Provjeri status narudžbe u „Moj račun“" : sl ? "Preveri status naročila v »Moj račun«" : lt ? "Patikrink užsakymo būseną skiltyje „Mano paskyra“" : lv ? "Pārbaudi pasūtījuma statusu sadaļā „Mans konts“" : no ? "Sjekk bestillingsstatusen under Min konto" : fi ? "Tarkista tilauksen tila Omasta tilistä" : da ? "Tjek bestillingens status under Min konto" : sv ? "Kontrollera beställningens status på Mitt konto" : pl ? "Sprawdź status zamówienia na stronie Mojego konta" : tr ? "Sipariş durumunuzu Hesabım sayfasından takip edin" : ru ? "Отслеживайте статус заказа в разделе «Мой аккаунт»" : "Track your order status in My Page"}</p>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-2">🏎️</div>
          <p className="text-xs font-bold text-gray-600">{ja ? "InstagramでF1の最新情報をチェック" : zh ? "在 Instagram 查看 F1 最新动态" : es ? "Sigue la F1 en nuestro Instagram" : fr ? "Suivez la F1 sur notre Instagram" : de ? "Verfolgen Sie die F1 auf unserem Instagram" : it ? "Segui la F1 sul nostro Instagram" : pt ? "Siga a F1 no nosso Instagram" : nl ? "Volg de F1 op onze Instagram" : ko ? "Instagram에서 F1 소식을 받아 보세요" : ar ? "تابع أخبار F1 على حسابنا في Instagram" : hu ? "Kövesd az F1-et az Instagramunkon" : ro ? "Urmărește F1 pe Instagramul nostru" : sk ? "Sleduj F1 na našom Instagrame" : bg ? "Следи F1 в нашия Instagram" : hr ? "Prati F1 na našem Instagramu" : sl ? "Spremljaj F1 na našem Instagramu" : lt ? "Sek F1 mūsų Instagram paskyroje" : lv ? "Seko F1 mūsu Instagram kontā" : no ? "Følg F1 på Instagramen vår" : fi ? "Seuraa F1:tä Instagramissamme" : da ? "Følg F1 på vores Instagram" : sv ? "Följ F1 på vår Instagram" : pl ? "Śledź F1 na naszym Instagramie" : tr ? "Formula 1'i Instagram'ımızda takip edin" : ru ? "Следите за Формулой-1 в нашем Instagram" : "Keep up with F1 on our Instagram"}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link href={localize("/shop/mypage")}
          className="px-8 py-4 bg-black text-white rounded-2xl font-black text-sm hover:bg-gray-900 transition-colors shadow-lg text-center active:scale-[0.98]">
          {ja ? "注文履歴を見る" : zh ? "查看订单记录" : es ? "Ver mis pedidos" : fr ? "Voir mes commandes" : de ? "Meine Bestellungen ansehen" : it ? "Vedi i miei ordini" : pt ? "Ver meus pedidos" : nl ? "Mijn bestellingen bekijken" : ko ? "내 주문 보기" : ar ? "عرض طلباتي" : hu ? "Rendeléseim megtekintése" : ro ? "Vezi comenzile mele" : sk ? "Zobraziť moje objednávky" : bg ? "Виж моите поръчки" : hr ? "Pogledaj moje narudžbe" : sl ? "Oglej si moja naročila" : lt ? "Peržiūrėti mano užsakymus" : lv ? "Skatīt manus pasūtījumus" : no ? "Vis bestillingene mine" : fi ? "Näytä tilaukseni" : da ? "Vis mine bestillinger" : sv ? "Visa mina beställningar" : pl ? "Zobacz moje zamówienia" : tr ? "Siparişlerim" : ru ? "Мои заказы" : "View My Orders"}
        </Link>
        <Link href={localize("/shop")}
          className="px-8 py-4 border border-black/10 rounded-2xl font-black text-sm hover:bg-gray-50 transition-colors text-center">
          {ja ? "買い物を続ける" : zh ? "继续购物" : es ? "Seguir comprando" : fr ? "Continuer mes achats" : de ? "Weiter einkaufen" : it ? "Continua lo shopping" : pt ? "Continuar comprando" : nl ? "Verder winkelen" : ko ? "쇼핑 계속하기" : ar ? "متابعة التسوق" : hu ? "Vásárlás folytatása" : ro ? "Continuă cumpărăturile" : sk ? "Pokračovať v nákupe" : bg ? "Продължи с пазаруването" : hr ? "Nastavi kupovati" : sl ? "Nadaljuj z nakupovanjem" : lt ? "Tęsti apsipirkimą" : lv ? "Turpināt iepirkties" : no ? "Fortsett å handle" : fi ? "Jatka ostoksia" : da ? "Fortsæt med at handle" : sv ? "Fortsätt handla" : pl ? "Kontynuuj zakupy" : tr ? "Alışverişe Devam Et" : ru ? "Продолжить покупки" : "Continue Shopping"}
        </Link>
      </div>
    </div>
  );
}
