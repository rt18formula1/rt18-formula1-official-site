"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

export function InquiryClient() {
  const { language: lang, localize} = useLanguage();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderId: "",
    subject: "",
    message: "",
  });
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const t = {
    title: lang === "ja" ? "ショップに関するお問い合わせ" : lang === "zh" ? "商店咨询" : lang === "es" ? "Consulta sobre la tienda" : lang === "fr" ? "Question sur la boutique" : lang === "de" ? "Frage zum Shop" : lang === "it" ? "Domanda sul negozio" : lang === "pt" ? "Dúvida sobre a loja" : lang === "nl" ? "Vraag over de winkel" : lang === "ko" ? "숍 문의" : lang === "ar" ? "استفسار عن المتجر" : lang === "hu" ? "Kapcsolat a bolttal" : lang === "ro" ? "Contact magazin" : lang === "sk" ? "Kontakt obchodu" : lang === "bg" ? "Контакт с магазина" : lang === "hr" ? "Kontakt s trgovinom" : lang === "sl" ? "Kontakt s trgovino" : lang === "lt" ? "Susisiekti su parduotuve" : lang === "lv" ? "Sazināties ar veikalu" : lang === "no" ? "Kontakt butikken" : lang === "fi" ? "Ota yhteyttä kauppaan" : lang === "da" ? "Kontakt butikken" : lang === "sv" ? "Kontakta butiken" : lang === "pl" ? "Kontakt ze sklepem" : lang === "tr" ? "Mağaza İletişim Formu" : lang === "ru" ? "Обращение в магазин" : "Shop Inquiry",
    desc: lang === "ja" ? "商品についてのご質問やご注文に関するお問い合わせはこちらからお願いいたします。" : lang === "zh" ? "有关商品或订单的疑问，请通过此表单咨询。" : lang === "es" ? "Utiliza este formulario para preguntas sobre productos o consultas sobre tu pedido." : lang === "fr" ? "Utilisez ce formulaire pour toute question sur les produits ou votre commande." : lang === "de" ? "Nutzen Sie dieses Formular für Fragen zu Produkten oder zu Ihrer Bestellung." : lang === "it" ? "Usa questo modulo per domande sui prodotti o sul tuo ordine." : lang === "pt" ? "Use este formulário para dúvidas sobre produtos ou seu pedido." : lang === "nl" ? "Gebruik dit formulier voor vragen over producten of je bestelling." : lang === "ko" ? "상품이나 주문에 관한 문의는 이 양식을 이용해 주세요." : lang === "ar" ? "يرجى استخدام هذا النموذج للأسئلة حول المنتجات أو الاستفسارات المتعلقة بطلبك." : lang === "hu" ? "Használd ezt az űrlapot, ha termékekről vagy a rendelésedről szeretnél kérdezni." : lang === "ro" ? "Folosește acest formular dacă ai întrebări despre produse sau despre comanda ta." : lang === "sk" ? "Tento formulár použi, ak máš otázky k produktom alebo k svojej objednávke." : lang === "bg" ? "Използвай този формуляр, ако имаш въпроси за продуктите или поръчката си." : lang === "hr" ? "Koristi ovaj obrazac ako imaš pitanja o proizvodima ili svojoj narudžbi." : lang === "sl" ? "Uporabi ta obrazec, če imaš vprašanja o izdelkih ali svojem naročilu." : lang === "lt" ? "Naudokis šia forma, jei turi klausimų apie prekes ar savo užsakymą." : lang === "lv" ? "Izmanto šo formu, ja tev ir jautājumi par precēm vai savu pasūtījumu." : lang === "no" ? "Bruk dette skjemaet for å spørre om produkter eller bestillingen din." : lang === "fi" ? "Käytä tätä lomaketta kysyäksesi tuotteista tai tilauksestasi." : lang === "da" ? "Brug denne formular til at stille spørgsmål om produkter eller din bestilling." : lang === "sv" ? "Använd detta formulär för att ställa frågor om produkter eller din beställning." : lang === "pl" ? "Skorzystaj z tego formularza, aby zadać pytania o produkty lub zapytać o swoje zamówienie." : lang === "tr" ? "Ürünlerle ilgili sorularınız veya siparişinizle ilgili başvurularınız için bu formu kullanın." : lang === "ru" ? "Используйте эту форму для вопросов о товарах или обращений по поводу вашего заказа." : "Please use this form for questions about products or inquiries regarding your order.",
    name: lang === "ja" ? "お名前" : lang === "zh" ? "姓名" : lang === "es" ? "Nombre" : lang === "fr" ? "Prénom" : lang === "de" ? "Vorname" : lang === "it" ? "Nome" : lang === "pt" ? "Nome" : lang === "nl" ? "Voornaam" : lang === "ko" ? "이름" : lang === "ar" ? "الاسم الأول" : lang === "hu" ? "Név" : lang === "ro" ? "Nume" : lang === "sk" ? "Meno" : lang === "bg" ? "Име" : lang === "hr" ? "Ime" : lang === "sl" ? "Ime" : lang === "lt" ? "Vardas" : lang === "lv" ? "Vārds" : lang === "no" ? "Navn" : lang === "fi" ? "Nimi" : lang === "da" ? "Navn" : lang === "sv" ? "Namn" : lang === "pl" ? "Imię i nazwisko" : lang === "tr" ? "Ad" : lang === "ru" ? "Имя" : "Name",
    namePlaceholder: lang === "ja" ? "山田 太郎" : lang === "zh" ? "王小明" : lang === "es" ? "María García" : lang === "fr" ? "Marie Dupont" : lang === "de" ? "Anna Müller" : lang === "it" ? "Giulia Rossi" : lang === "pt" ? "Maria Silva" : lang === "nl" ? "Emma de Vries" : lang === "ko" ? "홍길동" : lang === "ar" ? "أحمد محمد" : lang === "hu" ? "Nagy János" : lang === "ro" ? "Ion Popescu" : lang === "sk" ? "Ján Novák" : lang === "bg" ? "Иван Иванов" : lang === "hr" ? "Ivan Horvat" : lang === "sl" ? "Janez Novak" : lang === "lt" ? "Jonas Jonaitis" : lang === "lv" ? "Jānis Bērziņš" : lang === "no" ? "Ola Hansen" : lang === "fi" ? "Matti Virtanen" : lang === "da" ? "Erik Jensen" : lang === "sv" ? "Erik Svensson" : lang === "pl" ? "Jan Kowalski" : lang === "tr" ? "Ahmet Yılmaz" : lang === "ru" ? "Иван Иванов" : "John Doe",
    email: lang === "ja" ? "メールアドレス" : lang === "zh" ? "邮箱地址" : lang === "es" ? "Correo electrónico" : lang === "fr" ? "Adresse e-mail" : lang === "de" ? "E-Mail-Adresse" : lang === "it" ? "Indirizzo e-mail" : lang === "pt" ? "Endereço de e-mail" : lang === "nl" ? "E-mailadres" : lang === "ko" ? "이메일 주소" : lang === "ar" ? "عنوان البريد الإلكتروني" : lang === "hu" ? "E-mail" : lang === "ro" ? "E-mail" : lang === "sk" ? "E-mail" : lang === "bg" ? "Имейл" : lang === "hr" ? "E-pošta" : lang === "sl" ? "E-pošta" : lang === "lt" ? "El. paštas" : lang === "lv" ? "E-pasts" : lang === "no" ? "E-post" : lang === "fi" ? "Sähköposti" : lang === "da" ? "E-mail" : lang === "sv" ? "E-post" : lang === "pl" ? "E-mail" : lang === "tr" ? "E-posta" : lang === "ru" ? "Электронная почта" : "Email",
    emailPlaceholder: lang === "ja" ? "example@example.com" : "example@example.com",
    orderId: lang === "ja" ? "注文番号（任意）" : lang === "zh" ? "订单号（可选）" : lang === "es" ? "Número de pedido (opcional)" : lang === "fr" ? "Numéro de commande (facultatif)" : lang === "de" ? "Bestellnummer (optional)" : lang === "it" ? "Numero d’ordine (facoltativo)" : lang === "pt" ? "Número do pedido (opcional)" : lang === "nl" ? "Bestelnummer (optioneel)" : lang === "ko" ? "주문 번호 (선택 사항)" : lang === "ar" ? "رقم الطلب (اختياري)" : lang === "hu" ? "Rendelési szám (nem kötelező)" : lang === "ro" ? "Număr comandă (opțional)" : lang === "sk" ? "Číslo objednávky (voliteľné)" : lang === "bg" ? "Номер на поръчката (по избор)" : lang === "hr" ? "Broj narudžbe (neobavezno)" : lang === "sl" ? "Številka naročila (neobvezno)" : lang === "lt" ? "Užsakymo numeris (neprivaloma)" : lang === "lv" ? "Pasūtījuma numurs (nav obligāti)" : lang === "no" ? "Ordrenummer (valgfritt)" : lang === "fi" ? "Tilausnumero (valinnainen)" : lang === "da" ? "Ordrenummer (valgfrit)" : lang === "sv" ? "Ordernummer (valfritt)" : lang === "pl" ? "Numer zamówienia (opcjonalnie)" : lang === "tr" ? "Sipariş Numarası (İsteğe Bağlı)" : lang === "ru" ? "Номер заказа (необязательно)" : "Order ID (Optional)",
    orderIdPlaceholder: lang === "ja" ? "例: ORD-12345" : lang === "zh" ? "例：ORD-12345" : lang === "es" ? "ej.: ORD-12345" : lang === "fr" ? "ex. : ORD-12345" : lang === "de" ? "z. B.: ORD-12345" : lang === "it" ? "es.: ORD-12345" : lang === "pt" ? "ex.: ORD-12345" : lang === "nl" ? "bijv. ORD-12345" : lang === "ko" ? "예: ORD-12345" : lang === "ar" ? "مثال: ORD-12345" : lang === "hu" ? "pl. ORD-12345" : lang === "ro" ? "ex. ORD-12345" : lang === "sk" ? "napr. ORD-12345" : lang === "bg" ? "напр. ORD-12345" : lang === "hr" ? "npr. ORD-12345" : lang === "sl" ? "npr. ORD-12345" : lang === "lt" ? "pvz., ORD-12345" : lang === "lv" ? "piem., ORD-12345" : lang === "no" ? "f.eks. ORD-12345" : lang === "fi" ? "esim. ORD-12345" : lang === "da" ? "f.eks. ORD-12345" : lang === "sv" ? "t.ex. ORD-12345" : lang === "pl" ? "np. ORD-12345" : lang === "tr" ? "örn. ORD-12345" : lang === "ru" ? "например, ORD-12345" : "e.g. ORD-12345",
    subject: lang === "ja" ? "件名" : lang === "zh" ? "主题" : lang === "es" ? "Asunto" : lang === "fr" ? "Objet" : lang === "de" ? "Betreff" : lang === "it" ? "Oggetto" : lang === "pt" ? "Assunto" : lang === "nl" ? "Onderwerp" : lang === "ko" ? "제목" : lang === "ar" ? "الموضوع" : lang === "hu" ? "Tárgy" : lang === "ro" ? "Subiect" : lang === "sk" ? "Predmet" : lang === "bg" ? "Тема" : lang === "hr" ? "Tema" : lang === "sl" ? "Zadeva" : lang === "lt" ? "Tema" : lang === "lv" ? "Tēma" : lang === "no" ? "Emne" : lang === "fi" ? "Aihe" : lang === "da" ? "Emne" : lang === "sv" ? "Ämne" : lang === "pl" ? "Temat" : lang === "tr" ? "Konu" : lang === "ru" ? "Тема" : "Subject",
    subjectPlaceholder: lang === "ja" ? "商品の配送について" : lang === "zh" ? "关于商品配送" : lang === "es" ? "Sobre la entrega del producto" : lang === "fr" ? "À propos de la livraison du produit" : lang === "de" ? "Zur Lieferung des Produkts" : lang === "it" ? "Riguardo alla consegna del prodotto" : lang === "pt" ? "Sobre a entrega do produto" : lang === "nl" ? "Over productlevering" : lang === "ko" ? "상품 전달에 관하여" : lang === "ar" ? "بخصوص تسليم المنتج" : lang === "hu" ? "Termékkézbesítési ügy" : lang === "ro" ? "Problemă privind livrarea produsului" : lang === "sk" ? "Problém s doručením produktu" : lang === "bg" ? "Проблем с доставката на продукта" : lang === "hr" ? "Problem s dostavom proizvoda" : lang === "sl" ? "Težava z dostavo izdelka" : lang === "lt" ? "Prekės pristatymo problema" : lang === "lv" ? "Problēma ar preces piegādi" : lang === "no" ? "Sak om produktlevering" : lang === "fi" ? "Tuotteen toimitusta koskeva asia" : lang === "da" ? "Vedrørende produktlevering" : lang === "sv" ? "Angående produktleverans" : lang === "pl" ? "W sprawie dostawy produktu" : lang === "tr" ? "Ürün teslimatı hakkında" : lang === "ru" ? "О доставке товара" : "Regarding product delivery",
    message: lang === "ja" ? "お問い合わせ内容" : lang === "zh" ? "咨询内容" : lang === "es" ? "Mensaje" : lang === "fr" ? "Message" : lang === "de" ? "Nachricht" : lang === "it" ? "Messaggio" : lang === "pt" ? "Mensagem" : lang === "nl" ? "Bericht" : lang === "ko" ? "메시지" : lang === "ar" ? "الرسالة" : lang === "hu" ? "Üzenet" : lang === "ro" ? "Mesaj" : lang === "sk" ? "Správa" : lang === "bg" ? "Съобщение" : lang === "hr" ? "Poruka" : lang === "sl" ? "Sporočilo" : lang === "lt" ? "Žinutė" : lang === "lv" ? "Ziņojums" : lang === "no" ? "Melding" : lang === "fi" ? "Viesti" : lang === "da" ? "Besked" : lang === "sv" ? "Meddelande" : lang === "pl" ? "Wiadomość" : lang === "tr" ? "Mesaj" : lang === "ru" ? "Сообщение" : "Message",
    messagePlaceholder: lang === "ja" ? "お問い合わせ内容をご記入ください" : lang === "zh" ? "请填写咨询内容" : lang === "es" ? "Escribe tu mensaje aquí" : lang === "fr" ? "Écrivez votre message ici" : lang === "de" ? "Schreiben Sie Ihre Nachricht hier" : lang === "it" ? "Scrivi qui il tuo messaggio" : lang === "pt" ? "Escreva sua mensagem aqui" : lang === "nl" ? "Schrijf hier je bericht" : lang === "ko" ? "메시지를 입력해 주세요" : lang === "ar" ? "يرجى إدخال رسالتك هنا" : lang === "hu" ? "Írd ide az üzenetedet" : lang === "ro" ? "Scrie mesajul tău aici" : lang === "sk" ? "Sem napíš svoju správu" : lang === "bg" ? "Напиши съобщението си тук" : lang === "hr" ? "Napiši svoju poruku ovdje" : lang === "sl" ? "Svoje sporočilo napiši tukaj" : lang === "lt" ? "Savo žinutę rašyk čia" : lang === "lv" ? "Savu ziņojumu raksti šeit" : lang === "no" ? "Skriv meldingen din her" : lang === "fi" ? "Kirjoita viestisi tähän" : lang === "da" ? "Skriv din besked her" : lang === "sv" ? "Skriv ditt meddelande här" : lang === "pl" ? "Wpisz swoją wiadomość tutaj" : lang === "tr" ? "Mesajınızı buraya yazın" : lang === "ru" ? "Введите ваше сообщение" : "Please enter your message here",
    submit: lang === "ja" ? "送信する" : lang === "zh" ? "发送" : lang === "es" ? "Enviar mensaje" : lang === "fr" ? "Envoyer le message" : lang === "de" ? "Nachricht senden" : lang === "it" ? "Invia messaggio" : lang === "pt" ? "Enviar mensagem" : lang === "nl" ? "Bericht verzenden" : lang === "ko" ? "메시지 보내기" : lang === "ar" ? "إرسال الرسالة" : lang === "hu" ? "Üzenet küldése" : lang === "ro" ? "Trimite mesajul" : lang === "sk" ? "Odoslať správu" : lang === "bg" ? "Изпрати съобщение" : lang === "hr" ? "Pošalji poruku" : lang === "sl" ? "Pošlji sporočilo" : lang === "lt" ? "Siųsti žinutę" : lang === "lv" ? "Sūtīt ziņojumu" : lang === "no" ? "Send melding" : lang === "fi" ? "Lähetä viesti" : lang === "da" ? "Send besked" : lang === "sv" ? "Skicka meddelande" : lang === "pl" ? "Wyślij wiadomość" : lang === "tr" ? "Mesaj Gönder" : lang === "ru" ? "Отправить сообщение" : "Send Message",
    submitting: lang === "ja" ? "送信中..." : lang === "zh" ? "发送中..." : lang === "es" ? "Enviando..." : lang === "fr" ? "Envoi en cours..." : lang === "de" ? "Wird gesendet..." : lang === "it" ? "Invio in corso..." : lang === "pt" ? "Enviando..." : lang === "nl" ? "Verzenden..." : lang === "ko" ? "전송 중..." : lang === "ar" ? "جارٍ الإرسال..." : lang === "hu" ? "Küldés..." : lang === "ro" ? "Se trimite..." : lang === "sk" ? "Odosiela sa..." : lang === "bg" ? "Изпраща се..." : lang === "hr" ? "Šalje se..." : lang === "sl" ? "Pošiljanje..." : lang === "lt" ? "Siunčiama..." : lang === "lv" ? "Tiek sūtīts..." : lang === "no" ? "Sender..." : lang === "fi" ? "Lähetetään..." : lang === "da" ? "Sender..." : lang === "sv" ? "Skickar..." : lang === "pl" ? "Wysyłanie..." : lang === "tr" ? "Gönderiliyor..." : lang === "ru" ? "Отправка..." : "Sending...",
    success: lang === "ja" ? "お問い合わせを送信しました。内容を確認次第、ご連絡いたします。" : lang === "zh" ? "您的咨询已发送。我们确认内容后会尽快与您联系。" : lang === "es" ? "Tu consulta se ha enviado. Te responderemos en breve." : lang === "fr" ? "Votre demande a été envoyée. Nous vous répondrons bientôt." : lang === "de" ? "Ihre Anfrage wurde gesendet. Wir antworten Ihnen in Kürze." : lang === "it" ? "La tua richiesta è stata inviata. Ti risponderemo a breve." : lang === "pt" ? "Sua solicitação foi enviada. Responderemos em breve." : lang === "nl" ? "Je vraag is verzonden. We reageren binnenkort." : lang === "ko" ? "문의가 전송되었습니다. 곧 답변드리겠습니다." : lang === "ar" ? "تم إرسال استفسارك. سنرد عليك قريبًا." : lang === "hu" ? "Üzenetedet elküldtük. Hamarosan válaszolunk." : lang === "ro" ? "Mesajul tău a fost trimis. Îți vom răspunde în curând." : lang === "sk" ? "Tvoja správa bola odoslaná. Čoskoro ti odpovieme." : lang === "bg" ? "Съобщението ти беше изпратено. Ще ти отговорим скоро." : lang === "hr" ? "Tvoja je poruka poslana. Odgovorit ćemo uskoro." : lang === "sl" ? "Tvoje sporočilo je poslano. Odgovorili bomo kmalu." : lang === "lt" ? "Tavo žinutė išsiųsta. Netrukus atsakysime." : lang === "lv" ? "Tavs ziņojums ir nosūtīts. Drīz atbildēsim." : lang === "no" ? "Meldingen din er sendt. Vi kommer tilbake til deg snart." : lang === "fi" ? "Viestisi on lähetetty. Palaamme asiaan pian." : lang === "da" ? "Din besked er sendt. Vi vender snart tilbage." : lang === "sv" ? "Ditt meddelande har skickats. Vi återkommer snart." : lang === "pl" ? "Twoja wiadomość została wysłana. Odezwiemy się wkrótce." : lang === "tr" ? "Mesajınız gönderildi. En kısa sürede size dönüş yapacağız." : lang === "ru" ? "Ваше обращение отправлено. Мы свяжемся с вами в ближайшее время." : "Your inquiry has been sent. We will get back to you shortly.",
    error: lang === "ja" ? "エラーが発生しました。時間をおいて再度お試しください。" : lang === "zh" ? "发生错误，请稍后再试。" : lang === "es" ? "Se ha producido un error. Inténtalo de nuevo más tarde." : lang === "fr" ? "Une erreur s’est produite. Veuillez réessayer plus tard." : lang === "de" ? "Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut." : lang === "it" ? "Si è verificato un errore. Riprova più tardi." : lang === "pt" ? "Ocorreu um erro. Tente novamente mais tarde." : lang === "nl" ? "Er is een fout opgetreden. Probeer het later opnieuw." : lang === "ko" ? "오류가 발생했습니다. 잠시 후 다시 시도해 주세요." : lang === "ar" ? "حدث خطأ. يرجى المحاولة مرة أخرى لاحقًا." : lang === "hu" ? "Hiba történt. Próbáld újra később." : lang === "ro" ? "A apărut o eroare. Încearcă din nou mai târziu." : lang === "sk" ? "Vyskytla sa chyba. Skús to znova neskôr." : lang === "bg" ? "Възникна грешка. Опитай отново по-късно." : lang === "hr" ? "Došlo je do pogreške. Pokušaj ponovno kasnije." : lang === "sl" ? "Prišlo je do napake. Poskusi znova pozneje." : lang === "lt" ? "Įvyko klaida. Bandyk dar kartą vėliau." : lang === "lv" ? "Radās kļūda. Mēģini vēlreiz vēlāk." : lang === "no" ? "Det oppstod en feil. Prøv igjen senere." : lang === "fi" ? "Tapahtui virhe. Yritä myöhemmin uudelleen." : lang === "da" ? "Der opstod en fejl. Prøv igen senere." : lang === "sv" ? "Ett fel uppstod. Försök igen senare." : lang === "pl" ? "Wystąpił błąd. Spróbuj ponownie później." : lang === "tr" ? "Bir hata oluştu. Lütfen daha sonra tekrar deneyin." : lang === "ru" ? "Произошла ошибка. Повторите попытку позже." : "An error occurred. Please try again later.",
    backToShop: lang === "ja" ? "ショップに戻る" : lang === "zh" ? "返回商店" : lang === "es" ? "Volver a la tienda" : lang === "fr" ? "Retour à la boutique" : lang === "de" ? "Zurück zum Shop" : lang === "it" ? "Torna al negozio" : lang === "pt" ? "Voltar à loja" : lang === "nl" ? "Terug naar winkel" : lang === "ko" ? "숍으로 돌아가기" : lang === "ar" ? "العودة إلى المتجر" : lang === "hu" ? "Vissza a boltba" : lang === "ro" ? "Înapoi la magazin" : lang === "sk" ? "Späť do obchodu" : lang === "bg" ? "Назад към магазина" : lang === "hr" ? "Natrag u trgovinu" : lang === "sl" ? "Nazaj v trgovino" : lang === "lt" ? "Atgal į parduotuvę" : lang === "lv" ? "Atpakaļ uz veikalu" : lang === "no" ? "Tilbake til butikken" : lang === "fi" ? "Takaisin kauppaan" : lang === "da" ? "Tilbage til butikken" : lang === "sv" ? "Tillbaka till butiken" : lang === "pl" ? "Wróć do sklepu" : lang === "tr" ? "Mağazaya Dön" : lang === "ru" ? "Назад в магазин" : "Back to Shop",
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/shop/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setFormData({ name: "", email: "", orderId: "", subject: "", message: "" });
    } catch (err: any) {
      console.error("Submit error:", err);
      setStatus("error");
      setErrorMessage(err.message || t.error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8 md:mb-12 text-center">
          <Link href={localize("/shop")} className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-black transition-colors mb-6">
            <span className="inline-block rtl:-scale-x-100">←</span> {t.backToShop}
          </Link>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight rtl:tracking-normaler mb-4">{t.title}</h1>
          <p className="text-gray-500 text-sm md:text-base">{t.desc}</p>
        </div>

        {/* Form Container */}
        <div className="bg-white border border-black/10 rounded-3xl p-6 md:p-10 shadow-xl">
          {status === "success" ? (
            <div className="text-center py-12 animate-in fade-in zoom-in duration-300">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                ✓
              </div>
              <h2 className="text-2xl font-black mb-4">{t.success}</h2>
              <button 
                onClick={() => setStatus("idle")}
                className="mt-8 px-8 py-3 bg-black text-white font-black uppercase tracking-widest rtl:tracking-normal text-sm rounded-full hover:bg-gray-800 transition-all"
              >
                {lang === "ja" ? "新しく問い合わせる" : lang === "zh" ? "再次咨询" : lang === "es" ? "Enviar otra consulta" : lang === "fr" ? "Envoyer une autre demande" : lang === "de" ? "Weitere Anfrage senden" : lang === "it" ? "Invia un’altra richiesta" : lang === "pt" ? "Enviar outra solicitação" : lang === "nl" ? "Nog een aanvraag verzenden" : lang === "ko" ? "다른 문의 보내기" : lang === "ar" ? "إرسال استفسار آخر" : lang === "hu" ? "Új üzenet küldése" : lang === "ro" ? "Trimite un mesaj nou" : lang === "sk" ? "Odoslať novú správu" : lang === "bg" ? "Изпрати ново съобщение" : lang === "hr" ? "Pošalji novu poruku" : lang === "sl" ? "Pošlji novo sporočilo" : lang === "lt" ? "Siųsti naują žinutę" : lang === "lv" ? "Sūtīt jaunu ziņojumu" : lang === "no" ? "Send en ny melding" : lang === "fi" ? "Lähetä uusi viesti" : lang === "da" ? "Send en ny besked" : lang === "sv" ? "Skicka ett nytt meddelande" : lang === "pl" ? "Wyślij kolejną wiadomość" : lang === "tr" ? "Başka bir mesaj gönder" : lang === "ru" ? "Отправить ещё одно обращение" : "Send another inquiry"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700">
                    {t.name} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                    {t.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.emailPlaceholder}
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Order ID */}
                <div className="space-y-2">
                  <label htmlFor="orderId" className="block text-sm font-bold text-gray-700">
                    {t.orderId}
                  </label>
                  <input
                    type="text"
                    id="orderId"
                    name="orderId"
                    value={formData.orderId}
                    onChange={handleChange}
                    placeholder={t.orderIdPlaceholder}
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-sm font-bold text-gray-700">
                    {t.subject}
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange as any}
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all appearance-none"
                  >
                    <option value="">{lang === 'ja' ? '選択してください' : lang === "zh" ? '请选择主题' : lang === "es" ? "Selecciona un tema" : lang === "fr" ? "Sélectionnez un sujet" : lang === "de" ? "Thema auswählen" : lang === "it" ? "Seleziona un argomento" : lang === "pt" ? "Selecione um assunto" : lang === "nl" ? "Selecteer een onderwerp" : lang === "ko" ? "문의 주제를 선택해 주세요" : lang === "ar" ? "يرجى اختيار موضوع الاستفسار" : lang === "hu" ? 'Válassz témát' : lang === "ro" ? 'Alege un subiect' : lang === "sk" ? 'Vyber predmet' : lang === "bg" ? 'Избери тема' : lang === "hr" ? 'Odaberi temu' : lang === "sl" ? 'Izberi zadevo' : lang === "lt" ? 'Pasirink temą' : lang === "lv" ? 'Izvēlies tēmu' : lang === "no" ? 'Velg emne' : lang === "fi" ? 'Valitse aihe' : lang === "da" ? 'Vælg emne' : lang === "sv" ? 'Välj ämne' : lang === "pl" ? 'Wybierz temat' : lang === "tr" ? 'Bir konu seçin' : lang === "ru" ? 'Выберите тему' : 'Select a topic'}</option>
                    <option value="Order inquiry">{lang === 'ja' ? 'ご注文について' : lang === "zh" ? '关于订单' : lang === "es" ? "Consulta sobre un pedido" : lang === "fr" ? "Question sur une commande" : lang === "de" ? "Frage zu einer Bestellung" : lang === "it" ? "Domanda su un ordine" : lang === "pt" ? "Dúvida sobre um pedido" : lang === "nl" ? "Vraag over een bestelling" : lang === "ko" ? "주문 문의" : lang === "ar" ? "استفسار عن طلب" : lang === "hu" ? 'Rendelési kérdés' : lang === "ro" ? 'Întrebare despre comandă' : lang === "sk" ? 'Otázka k objednávke' : lang === "bg" ? 'Въпрос за поръчка' : lang === "hr" ? 'Pitanje o narudžbi' : lang === "sl" ? 'Vprašanje o naročilu' : lang === "lt" ? 'Klausimas apie užsakymą' : lang === "lv" ? 'Jautājums par pasūtījumu' : lang === "no" ? 'Spørsmål om bestilling' : lang === "fi" ? 'Tilausta koskeva kysymys' : lang === "da" ? 'Spørgsmål om bestilling' : lang === "sv" ? 'Fråga om beställning' : lang === "pl" ? 'Pytanie o zamówienie' : lang === "tr" ? 'Sipariş sorusu' : lang === "ru" ? 'Вопрос о заказе' : 'Order inquiry'}</option>
                    <option value="Shipping inquiry">{lang === 'ja' ? '発送・配送について' : lang === "zh" ? '关于发货与配送' : lang === "es" ? "Consulta sobre el envío" : lang === "fr" ? "Question sur la livraison" : lang === "de" ? "Frage zum Versand" : lang === "it" ? "Domanda sulla spedizione" : lang === "pt" ? "Dúvida sobre o envio" : lang === "nl" ? "Vraag over verzending" : lang === "ko" ? "배송 문의" : lang === "ar" ? "استفسار عن الشحن" : lang === "hu" ? 'Szállítási kérdés' : lang === "ro" ? 'Întrebare despre livrare' : lang === "sk" ? 'Otázka k doručeniu' : lang === "bg" ? 'Въпрос за доставка' : lang === "hr" ? 'Pitanje o dostavi' : lang === "sl" ? 'Vprašanje o dostavi' : lang === "lt" ? 'Klausimas apie pristatymą' : lang === "lv" ? 'Jautājums par piegādi' : lang === "no" ? 'Spørsmål om levering' : lang === "fi" ? 'Toimitusta koskeva kysymys' : lang === "da" ? 'Spørgsmål om fragt' : lang === "sv" ? 'Fråga om frakt' : lang === "pl" ? 'Pytanie o wysyłkę' : lang === "tr" ? 'Kargo sorusu' : lang === "ru" ? 'Вопрос о доставке' : 'Shipping inquiry'}</option>
                    <option value="Product question">{lang === 'ja' ? '商品について' : lang === "zh" ? '关于商品' : lang === "es" ? "Pregunta sobre un producto" : lang === "fr" ? "Question sur un produit" : lang === "de" ? "Frage zu einem Produkt" : lang === "it" ? "Domanda su un prodotto" : lang === "pt" ? "Dúvida sobre um produto" : lang === "nl" ? "Vraag over een product" : lang === "ko" ? "상품 문의" : lang === "ar" ? "استفسار عن منتج" : lang === "hu" ? 'Termékkérdés' : lang === "ro" ? 'Întrebare despre produs' : lang === "sk" ? 'Otázka k produktu' : lang === "bg" ? 'Въпрос за продукт' : lang === "hr" ? 'Pitanje o proizvodu' : lang === "sl" ? 'Vprašanje o izdelku' : lang === "lt" ? 'Klausimas apie prekę' : lang === "lv" ? 'Jautājums par preci' : lang === "no" ? 'Spørsmål om produkt' : lang === "fi" ? 'Tuotetta koskeva kysymys' : lang === "da" ? 'Spørgsmål om produkt' : lang === "sv" ? 'Fråga om produkt' : lang === "pl" ? 'Pytanie o produkt' : lang === "tr" ? 'Ürün sorusu' : lang === "ru" ? 'Вопрос о товаре' : 'Product question'}</option>
                    <option value="Commission request">{lang === 'ja' ? 'コミッションについて' : lang === "zh" ? '关于约稿委托' : lang === "es" ? "Encargo de ilustración" : lang === "fr" ? "Commande d’illustration" : lang === "de" ? "Illustrationsauftrag" : lang === "it" ? "Illustrazione su commissione" : lang === "pt" ? "Ilustração sob encomenda" : lang === "nl" ? "Illustratie op bestelling" : lang === "ko" ? "일러스트 의뢰" : lang === "ar" ? "طلب رسمة" : lang === "hu" ? 'Illusztráció rendelésre' : lang === "ro" ? 'Ilustrație la comandă' : lang === "sk" ? 'Ilustrácia na objednávku' : lang === "bg" ? 'Илюстрация по поръчка' : lang === "hr" ? 'Ilustracija po narudžbi' : lang === "sl" ? 'Ilustracija po naročilu' : lang === "lt" ? 'Iliustracija pagal užsakymą' : lang === "lv" ? 'Pasūtījuma ilustrācija' : lang === "no" ? 'Illustrasjon på bestilling' : lang === "fi" ? 'Tilauskuvitus' : lang === "da" ? 'Illustrationsbestilling' : lang === "sv" ? 'Illustrationsbeställning' : lang === "pl" ? 'Zamówienie ilustracji' : lang === "tr" ? 'İllüstrasyon siparişi' : lang === "ru" ? 'Заказ иллюстрации' : 'Commission request'}</option>
                    <option value="Payment issue">{lang === 'ja' ? 'お支払いについて' : lang === "zh" ? '关于支付' : lang === "es" ? "Problema con el pago" : lang === "fr" ? "Problème de paiement" : lang === "de" ? "Zahlungsproblem" : lang === "it" ? "Problema di pagamento" : lang === "pt" ? "Problema de pagamento" : lang === "nl" ? "Betalingsprobleem" : lang === "ko" ? "결제 문제" : lang === "ar" ? "مشكلة في الدفع" : lang === "hu" ? 'Fizetési probléma' : lang === "ro" ? 'Problemă de plată' : lang === "sk" ? 'Problém s platbou' : lang === "bg" ? 'Проблем с плащането' : lang === "hr" ? 'Problem s plaćanjem' : lang === "sl" ? 'Težava s plačilom' : lang === "lt" ? 'Mokėjimo problema' : lang === "lv" ? 'Problēma ar maksājumu' : lang === "no" ? 'Betalingsproblem' : lang === "fi" ? 'Maksuongelma' : lang === "da" ? 'Betalingsproblem' : lang === "sv" ? 'Betalningsproblem' : lang === "pl" ? 'Problem z płatnością' : lang === "tr" ? 'Ödeme sorunu' : lang === "ru" ? 'Проблема с оплатой' : 'Payment issue'}</option>
                    <option value="Other">{lang === 'ja' ? 'その他' : lang === "zh" ? '其他' : lang === "es" ? "Otro" : lang === "fr" ? "Autre" : lang === "de" ? "Sonstiges" : lang === "it" ? "Altro" : lang === "pt" ? "Outro" : lang === "nl" ? "Anders" : lang === "ko" ? "기타" : lang === "ar" ? "أخرى" : lang === "hu" ? 'Egyéb' : lang === "ro" ? 'Altele' : lang === "sk" ? 'Iné' : lang === "bg" ? 'Друго' : lang === "hr" ? 'Drugo' : lang === "sl" ? 'Drugo' : lang === "lt" ? 'Kita' : lang === "lv" ? 'Cits' : lang === "no" ? 'Annet' : lang === "fi" ? 'Muu' : lang === "da" ? 'Andet' : lang === "sv" ? 'Annat' : lang === "pl" ? 'Inne' : lang === "tr" ? 'Diğer' : lang === "ru" ? 'Другое' : 'Other'}</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-bold text-gray-700">
                  {t.message} <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.messagePlaceholder}
                  className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all resize-y"
                />
              </div>

              {/* Error Message */}
              {status === "error" && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100">
                  {errorMessage}
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={`w-full py-4 text-white font-black uppercase tracking-widest rtl:tracking-normal text-sm rounded-xl transition-all shadow-xl ${
                    status === "loading" 
                      ? "bg-gray-400 cursor-not-allowed" 
                      : "bg-black hover:bg-gray-800 hover:shadow-2xl hover:-translate-y-0.5"
                  }`}
                >
                  {status === "loading" ? t.submitting : t.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
