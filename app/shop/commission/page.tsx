"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

const t = {
  ja: {
    back: "ショップに戻る",
    title: "イラストコミッション",
    subtitle: "F1オリジナルイラストのオーダーメイド",
    howTitle: "流れ",
    steps: ["依頼","確認","見積もり","承認","契約","制作","確認","決済","納品"],
    loginPrompt: "コミッションの依頼にはログインが必要です。",
    loginBtn: "ログインして依頼する",
    detailLabel: "依頼内容 *",
    detailPlaceholder: "ドライバー・レース・スタイルなど、希望のイラストをご記入ください",
    budgetLabel: "予算（円）",
    budgetNote: "任意",
    budgetPlaceholder: "例: 5000",
    submit: "依頼を送信する",
    submitting: "送信中...",
    successTitle: "依頼を受け付けました！",
    successBody: "内容を確認のうえ、数日以内にご連絡いたします。",
    mypage: "マイページを見る",
    backToShop: "ショップに戻る",
    newRequest: "新しく依頼する",
  },
  en: {
    back: "Back to Shop",
    title: "Illustration Commission",
    subtitle: "Custom F1 illustrations made to order",
    howTitle: "How it works",
    steps: ["Request","Review","Quote","Approve","Agreement","Produce","Check","Payment","Delivery"],
    loginPrompt: "Please log in to submit a commission request.",
    loginBtn: "Login to Continue",
    detailLabel: "Request Details *",
    detailPlaceholder: "Describe your request: driver, race, style, etc.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "optional",
    budgetPlaceholder: "e.g. 5000",
    submit: "Submit Request",
    submitting: "Submitting...",
    successTitle: "Request Submitted!",
    successBody: "Thank you for your commission request. We will review it and get back to you within a few days.",
    mypage: "View My Page",
    backToShop: "Back to Shop",
    newRequest: "Submit another request",
  },
  zh: {
    back: "返回商店",
    title: "插画约稿",
    subtitle: "F1 原创插画定制",
    howTitle: "流程",
    steps: ["提交委托","确认","报价","确认报价","签订协议","制作","确认成品","付款","交付"],
    loginPrompt: "提交约稿委托需要先登录。",
    loginBtn: "登录后继续",
    detailLabel: "委托内容 *",
    detailPlaceholder: "请描述您的需求：车手、赛事、风格等",
    budgetLabel: "预算（日元）",
    budgetNote: "可选",
    budgetPlaceholder: "例：5000",
    submit: "提交委托",
    submitting: "提交中...",
    successTitle: "委托已提交！",
    successBody: "感谢您的委托。我们确认内容后，将在数日内与您联系。",
    mypage: "查看我的页面",
    backToShop: "返回商店",
    newRequest: "再次提交委托",
  },
  es: {
    back: "Volver a la tienda",
    title: "Encargo de ilustración",
    subtitle: "Ilustraciones de F1 originales hechas a medida",
    howTitle: "Cómo funciona",
    steps: ["Encargo","Revisión","Presupuesto","Aprobación","Acuerdo","Producción","Revisión","Pago","Entrega"],
    loginPrompt: "Inicia sesión para enviar un encargo.",
    loginBtn: "Iniciar sesión para continuar",
    detailLabel: "Detalles del encargo *",
    detailPlaceholder: "Describe tu encargo: piloto, carrera, estilo, etc.",
    budgetLabel: "Presupuesto (JPY)",
    budgetNote: "opcional",
    budgetPlaceholder: "ej.: 5000",
    submit: "Enviar encargo",
    submitting: "Enviando...",
    successTitle: "¡Encargo enviado!",
    successBody: "Gracias por tu encargo. Lo revisaremos y te responderemos en unos días.",
    mypage: "Ver Mi página",
    backToShop: "Volver a la tienda",
    newRequest: "Enviar otro encargo",
  },
  fr: {
    back: "Retour à la boutique",
    title: "Commande d’illustration",
    subtitle: "Illustrations F1 originales réalisées sur mesure",
    howTitle: "Comment ça marche",
    steps: ["Commande","Examen","Devis","Approbation","Accord","Production","Examen","Paiement","Livraison"],
    loginPrompt: "Connectez-vous pour envoyer une commande d’illustration.",
    loginBtn: "Se connecter pour continuer",
    detailLabel: "Détails de la commande *",
    detailPlaceholder: "Décrivez votre commande : pilote, course, style, etc.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "facultatif",
    budgetPlaceholder: "ex. : 5000",
    submit: "Envoyer la commande",
    submitting: "Envoi en cours...",
    successTitle: "Commande envoyée !",
    successBody: "Merci pour votre commande. Nous l’examinerons et vous répondrons dans quelques jours.",
    mypage: "Voir Mon compte",
    backToShop: "Retour à la boutique",
    newRequest: "Envoyer une autre commande",
  },
  de: {
    back: "Zurück zum Shop",
    title: "Illustrationsauftrag",
    subtitle: "Originale F1-Illustrationen nach Maß",
    howTitle: "So funktioniert es",
    steps: ["Auftrag","Prüfung","Angebot","Freigabe","Vereinbarung","Produktion","Prüfung","Zahlung","Lieferung"],
    loginPrompt: "Bitte melden Sie sich an, um einen Illustrationsauftrag zu senden.",
    loginBtn: "Anmelden und fortfahren",
    detailLabel: "Details zum Auftrag *",
    detailPlaceholder: "Beschreiben Sie Ihren Auftrag: Fahrer, Rennen, Stil usw.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "optional",
    budgetPlaceholder: "z. B.: 5000",
    submit: "Auftrag senden",
    submitting: "Wird gesendet...",
    successTitle: "Auftrag gesendet!",
    successBody: "Vielen Dank für Ihren Auftrag. Wir prüfen ihn und melden uns innerhalb weniger Tage bei Ihnen.",
    mypage: "Mein Konto ansehen",
    backToShop: "Zurück zum Shop",
    newRequest: "Weiteren Auftrag senden",
  },
  it: {
    back: "Torna al negozio",
    title: "Illustrazione su commissione",
    subtitle: "Illustrazioni di F1 originali su misura",
    howTitle: "Come funziona",
    steps: ["Richiesta","Revisione","Preventivo","Approvazione","Accordo","Produzione","Revisione","Pagamento","Consegna"],
    loginPrompt: "Accedi per inviare una richiesta di illustrazione su commissione.",
    loginBtn: "Accedi e continua",
    detailLabel: "Dettagli della commissione *",
    detailPlaceholder: "Descrivi la tua commissione: pilota, gara, stile, ecc.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "facoltativo",
    budgetPlaceholder: "es.: 5000",
    submit: "Invia la richiesta",
    submitting: "Invio in corso...",
    successTitle: "Richiesta inviata!",
    successBody: "Grazie per la tua richiesta. La esamineremo e ti ricontatteremo entro pochi giorni.",
    mypage: "Vedi il mio account",
    backToShop: "Torna al negozio",
    newRequest: "Invia un’altra richiesta",
  },
  pt: {
    back: "Voltar à loja",
    title: "Ilustração sob encomenda",
    subtitle: "Ilustrações de F1 originais sob medida",
    howTitle: "Como funciona",
    steps: ["Solicitação","Revisão","Orçamento","Aprovação","Acordo","Produção","Revisão","Pagamento","Entrega"],
    loginPrompt: "Entre para enviar uma solicitação de ilustração sob encomenda.",
    loginBtn: "Entrar e continuar",
    detailLabel: "Detalhes da encomenda *",
    detailPlaceholder: "Descreva sua encomenda: piloto, corrida, estilo, etc.",
    budgetLabel: "Orçamento (JPY)",
    budgetNote: "opcional",
    budgetPlaceholder: "ex.: 5000",
    submit: "Enviar a solicitação",
    submitting: "Enviando...",
    successTitle: "Solicitação enviada!",
    successBody: "Obrigado pela sua solicitação. Vamos analisá-la e entraremos em contato em poucos dias.",
    mypage: "Ver minha conta",
    backToShop: "Voltar à loja",
    newRequest: "Enviar outra solicitação",
  },
  nl: {
    back: "Terug naar winkel",
    title: "Illustratie op bestelling",
    subtitle: "Originele F1-illustraties op maat",
    howTitle: "Hoe het werkt",
    steps: ["Aanvraag","Beoordeling","Budget","Goedkeuring","Overeenkomst","Productie","Beoordeling","Betaling","Levering"],
    loginPrompt: "Log in om een aanvraag voor een illustratie op bestelling te verzenden.",
    loginBtn: "Inloggen en doorgaan",
    detailLabel: "Details van de bestelling *",
    detailPlaceholder: "Beschrijf je bestelling: coureur, race, stijl, enz.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "optioneel",
    budgetPlaceholder: "bijv. 5000",
    submit: "Aanvraag verzenden",
    submitting: "Verzenden...",
    successTitle: "Aanvraag verzonden!",
    successBody: "Bedankt voor je aanvraag. We beoordelen deze en nemen binnen enkele dagen contact op.",
    mypage: "Mijn account bekijken",
    backToShop: "Terug naar winkel",
    newRequest: "Nog een aanvraag verzenden",
  },
  ko: {
    back: "숍으로 돌아가기",
    title: "일러스트 의뢰",
    subtitle: "맞춤 오리지널 F1 일러스트",
    howTitle: "진행 방식",
    steps: ["신청","검토","예산","승인","계약","제작","확인","결제","전달"],
    loginPrompt: "일러스트 의뢰를 신청하려면 로그인해 주세요.",
    loginBtn: "로그인하고 계속하기",
    detailLabel: "의뢰 상세 내용 *",
    detailPlaceholder: "드라이버, 레이스, 스타일 등 의뢰 내용을 적어 주세요.",
    budgetLabel: "예산 (JPY)",
    budgetNote: "선택 사항",
    budgetPlaceholder: "예: 5000",
    submit: "신청 보내기",
    submitting: "전송 중...",
    successTitle: "신청이 전송되었습니다!",
    successBody: "신청해 주셔서 감사합니다. 검토 후 며칠 이내에 연락드리겠습니다.",
    mypage: "마이페이지 보기",
    backToShop: "숍으로 돌아가기",
    newRequest: "새 신청 보내기",
  },
  ar: {
    back: "العودة إلى المتجر",
    title: "طلب رسمة",
    subtitle: "رسمة F1 أصلية مخصصة",
    howTitle: "كيفية سير العملية",
    steps: ["التقديم","المراجعة","الميزانية","الموافقة","العقد","التنفيذ","التحقق","الدفع","التسليم"],
    loginPrompt: "يرجى تسجيل الدخول لتقديم طلب رسمة.",
    loginBtn: "تسجيل الدخول والمتابعة",
    detailLabel: "تفاصيل الطلب *",
    detailPlaceholder: "اكتب تفاصيل طلبك، مثل السائق أو السباق أو الأسلوب.",
    budgetLabel: "الميزانية (بالين الياباني)",
    budgetNote: "اختياري",
    budgetPlaceholder: "مثال: 5000",
    submit: "إرسال الطلب",
    submitting: "جارٍ الإرسال...",
    successTitle: "تم إرسال طلبك!",
    successBody: "شكرًا لتقديم طلبك. سنراجعه ونتواصل معك خلال بضعة أيام.",
    mypage: "عرض صفحتي",
    backToShop: "العودة إلى المتجر",
    newRequest: "إرسال طلب جديد",
  },
  ru: {
    back: "Назад в магазин",
    title: "Иллюстрация на заказ",
    subtitle: "Иллюстрации Формулы-1 на заказ",
    howTitle: "Как это работает",
    steps: ["Заказ","Рассмотрение","Расчёт стоимости","Подтвердить","Соглашение","Создание","Проверка","Оплата","Доставка"],
    loginPrompt: "Войдите, чтобы отправить заказ иллюстрации.",
    loginBtn: "Войти, чтобы продолжить",
    detailLabel: "Детали заказа *",
    detailPlaceholder: "Опишите ваш заказ: пилот, гонка, стиль и т. д.",
    budgetLabel: "Бюджет (иены)",
    budgetNote: "необязательно",
    budgetPlaceholder: "например, 5000",
    submit: "Отправить заказ",
    submitting: "Отправка...",
    successTitle: "Заказ отправлен!",
    successBody: "Спасибо за ваш заказ иллюстрации. Мы рассмотрим его и свяжемся с вами в течение нескольких дней.",
    mypage: "Мой аккаунт",
    backToShop: "Назад в магазин",
    newRequest: "Отправить ещё один заказ",
  },
  tr: {
    back: "Mağazaya Dön",
    title: "İllüstrasyon Siparişi",
    subtitle: "Sipariş üzerine özel Formula 1 illüstrasyonları",
    howTitle: "Nasıl çalışır",
    steps: ["Sipariş","İnceleme","Fiyat Teklifi","Onay","Anlaşma","Üretim","Kontrol","Ödeme","Teslimat"],
    loginPrompt: "İllüstrasyon siparişi göndermek için lütfen giriş yapın.",
    loginBtn: "Devam Etmek İçin Giriş Yap",
    detailLabel: "Sipariş Ayrıntıları *",
    detailPlaceholder: "İsteğinizi açıklayın: pilot, yarış, stil vb.",
    budgetLabel: "Bütçe (JPY)",
    budgetNote: "isteğe bağlı",
    budgetPlaceholder: "örn. 5000",
    submit: "Siparişi Gönder",
    submitting: "Gönderiliyor...",
    successTitle: "Sipariş Gönderildi!",
    successBody: "İllüstrasyon siparişiniz için teşekkür ederiz. İnceleyip birkaç gün içinde size dönüş yapacağız.",
    mypage: "Hesabımı Görüntüle",
    backToShop: "Mağazaya Dön",
    newRequest: "Başka bir sipariş gönder",
  },
  pl: {
    back: "Wróć do sklepu",
    title: "Ilustracja na zamówienie",
    subtitle: "Niestandardowe ilustracje F1 wykonywane na zamówienie",
    howTitle: "Jak to działa",
    steps: ["Zamówienie","Weryfikacja","Wycena","Zatwierdzenie","Umowa","Tworzenie","Sprawdzenie","Płatność","Dostawa"],
    loginPrompt: "Zaloguj się, aby wysłać zamówienie ilustracji.",
    loginBtn: "Zaloguj się, aby kontynuować",
    detailLabel: "Szczegóły zamówienia *",
    detailPlaceholder: "Opisz swoje zamówienie: kierowca, wyścig, styl itd.",
    budgetLabel: "Budżet (JPY)",
    budgetNote: "opcjonalnie",
    budgetPlaceholder: "np. 5000",
    submit: "Wyślij zamówienie",
    submitting: "Wysyłanie...",
    successTitle: "Zamówienie wysłane!",
    successBody: "Dziękujemy za zamówienie ilustracji. Przeanalizujemy je i odezwiemy się w ciągu kilku dni.",
    mypage: "Zobacz Moje konto",
    backToShop: "Wróć do sklepu",
    newRequest: "Wyślij kolejne zamówienie",
  },
  sv: {
    back: "Tillbaka till butiken",
    title: "Illustration på beställning",
    subtitle: "Skräddarsydda F1-illustrationer på beställning",
    howTitle: "Så fungerar det",
    steps: ["Beställning","Granskning","Offert","Godkännande","Avtal","Skapande","Kontroll","Betalning","Leverans"],
    loginPrompt: "Logga in för att skicka en illustrationsbeställning.",
    loginBtn: "Logga in för att fortsätta",
    detailLabel: "Beställningsdetaljer *",
    detailPlaceholder: "Beskriv din beställning: förare, lopp, stil med mera.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "valfritt",
    budgetPlaceholder: "t.ex. 5000",
    submit: "Skicka beställning",
    submitting: "Skickar...",
    successTitle: "Beställningen har skickats!",
    successBody: "Tack för din illustrationsbeställning. Vi granskar den och återkommer inom några dagar.",
    mypage: "Visa Mitt konto",
    backToShop: "Tillbaka till butiken",
    newRequest: "Skicka en ny beställning",
  },
  da: {
    back: "Tilbage til butikken",
    title: "Illustration på bestilling",
    subtitle: "Skræddersyede F1-illustrationer på bestilling",
    howTitle: "Sådan fungerer det",
    steps: ["Bestilling","Gennemgang","Tilbud","Godkendelse","Aftale","Oprettelse","Kontrol","Betaling","Levering"],
    loginPrompt: "Log ind for at sende en illustrationsbestilling.",
    loginBtn: "Log ind for at fortsætte",
    detailLabel: "Bestillingsdetaljer *",
    detailPlaceholder: "Beskriv din bestilling: kører, løb, stil med mere.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "valgfrit",
    budgetPlaceholder: "f.eks. 5000",
    submit: "Send bestilling",
    submitting: "Sender...",
    successTitle: "Bestillingen er sendt!",
    successBody: "Tak for din illustrationsbestilling. Vi gennemgår den og vender tilbage inden for få dage.",
    mypage: "Vis Min konto",
    backToShop: "Tilbage til butikken",
    newRequest: "Send en ny bestilling",
  },
  fi: {
    back: "Takaisin kauppaan",
    title: "Tilauskuvitus",
    subtitle: "Räätälöidyt F1-kuvitukset tilauksesta",
    howTitle: "Näin se toimii",
    steps: ["Tilaus","Tarkistus","Tarjous","Hyväksyntä","Sopimus","Luominen","Tarkistus","Maksu","Toimitus"],
    loginPrompt: "Kirjaudu sisään lähettääksesi kuvitustilauksen.",
    loginBtn: "Kirjaudu sisään jatkaaksesi",
    detailLabel: "Tilauksen tiedot *",
    detailPlaceholder: "Kuvaile tilauksesi: kuljettaja, kilpailu, tyyli ja muuta.",
    budgetLabel: "Budjetti (JPY)",
    budgetNote: "valinnainen",
    budgetPlaceholder: "esim. 5000",
    submit: "Lähetä tilaus",
    submitting: "Lähetetään...",
    successTitle: "Tilaus lähetetty!",
    successBody: "Kiitos kuvitustilauksestasi. Tarkistamme sen ja palaamme asiaan muutaman päivän kuluessa.",
    mypage: "Näytä Oma tili",
    backToShop: "Takaisin kauppaan",
    newRequest: "Lähetä uusi tilaus",
  },
  no: {
    back: "Tilbake til butikken",
    title: "Illustrasjon på bestilling",
    subtitle: "Skreddersydde F1-illustrasjoner på bestilling",
    howTitle: "Slik fungerer det",
    steps: ["Bestilling","Gjennomgang","Tilbud","Godkjenning","Avtale","Produksjon","Kontroll","Betaling","Levering"],
    loginPrompt: "Logg inn for å sende en illustrasjonsbestilling.",
    loginBtn: "Logg inn for å fortsette",
    detailLabel: "Bestillingsdetaljer *",
    detailPlaceholder: "Beskriv bestillingen din: fører, løp, stil og mer.",
    budgetLabel: "Budsjett (JPY)",
    budgetNote: "valgfritt",
    budgetPlaceholder: "f.eks. 5000",
    submit: "Send bestilling",
    submitting: "Sender...",
    successTitle: "Bestillingen er sendt!",
    successBody: "Takk for illustrasjonsbestillingen din. Vi gjennomgår den og kommer tilbake innen noen få dager.",
    mypage: "Vis Min konto",
    backToShop: "Tilbake til butikken",
    newRequest: "Send en ny bestilling",
  },
  hu: {
    back: "Vissza a boltba",
    title: "Illusztráció rendelésre",
    subtitle: "Egyedi F1-illusztrációk rendelésre",
    howTitle: "Így működik",
    steps: ["Rendelés","Áttekintés","Árajánlat","Jóváhagyás","Szerződés","Készítés","Ellenőrzés","Fizetés","Kézbesítés"],
    loginPrompt: "Illusztrációs rendelés küldéséhez jelentkezz be.",
    loginBtn: "Bejelentkezés a folytatáshoz",
    detailLabel: "Rendelés részletei *",
    detailPlaceholder: "Írd le a rendelésedet: versenyző, futam, stílus és egyebek.",
    budgetLabel: "Költségkeret (JPY)",
    budgetNote: "nem kötelező",
    budgetPlaceholder: "pl. 5000",
    submit: "Rendelés küldése",
    submitting: "Küldés...",
    successTitle: "Rendelés elküldve!",
    successBody: "Köszönjük az illusztrációs rendelésedet. Áttekintjük, és néhány napon belül válaszolunk.",
    mypage: "Fiókom megtekintése",
    backToShop: "Vissza a boltba",
    newRequest: "Új rendelés küldése",
  },
  ro: {
    back: "Înapoi la magazin",
    title: "Ilustrație la comandă",
    subtitle: "Ilustrații F1 personalizate la comandă",
    howTitle: "Cum funcționează",
    steps: ["Comandă","Analiză","Ofertă","Aprobare","Contract","Creare","Verificare","Plată","Livrare"],
    loginPrompt: "Conectează-te pentru a trimite o comandă de ilustrație.",
    loginBtn: "Conectează-te pentru a continua",
    detailLabel: "Detaliile comenzii *",
    detailPlaceholder: "Descrie comanda ta: pilot, cursă, stil și altele.",
    budgetLabel: "Buget (JPY)",
    budgetNote: "opțional",
    budgetPlaceholder: "ex. 5000",
    submit: "Trimite comanda",
    submitting: "Se trimite...",
    successTitle: "Comanda a fost trimisă!",
    successBody: "Îți mulțumim pentru comanda de ilustrație. O vom analiza și îți vom răspunde în câteva zile.",
    mypage: "Vezi Contul meu",
    backToShop: "Înapoi la magazin",
    newRequest: "Trimite o comandă nouă",
  },
  sk: {
    back: "Späť do obchodu",
    title: "Ilustrácia na objednávku",
    subtitle: "Ilustrácie F1 na mieru na objednávku",
    howTitle: "Ako to funguje",
    steps: ["Objednávka","Posúdenie","Cenová ponuka","Schválenie","Zmluva","Tvorba","Kontrola","Platba","Doručenie"],
    loginPrompt: "Prihlás sa a odošli objednávku ilustrácie.",
    loginBtn: "Prihlás sa a pokračuj",
    detailLabel: "Podrobnosti objednávky *",
    detailPlaceholder: "Popíš svoju objednávku: jazdec, preteky, štýl a ďalšie.",
    budgetLabel: "Rozpočet (JPY)",
    budgetNote: "voliteľné",
    budgetPlaceholder: "napr. 5000",
    submit: "Odoslať objednávku",
    submitting: "Odosiela sa...",
    successTitle: "Objednávka bola odoslaná!",
    successBody: "Ďakujeme za objednávku ilustrácie. Posúdime ju a odpovieme ti v priebehu niekoľkých dní.",
    mypage: "Pozrieť Môj účet",
    backToShop: "Späť do obchodu",
    newRequest: "Odoslať novú objednávku",
  },
  bg: {
    back: "Назад към магазина",
    title: "Илюстрация по поръчка",
    subtitle: "Илюстрации за F1 по мярка и по поръчка",
    howTitle: "Как работи",
    steps: ["Поръчка","Разглеждане","Оферта","Одобрение","Договор","Изработка","Проверка","Плащане","Доставка"],
    loginPrompt: "Влез и изпрати поръчка за илюстрация.",
    loginBtn: "Влез и продължи",
    detailLabel: "Подробности за поръчката *",
    detailPlaceholder: "Опиши поръчката си: пилот, състезание, стил и друго.",
    budgetLabel: "Бюджет (JPY)",
    budgetNote: "по избор",
    budgetPlaceholder: "напр. 5000",
    submit: "Изпрати поръчката",
    submitting: "Изпраща се...",
    successTitle: "Поръчката беше изпратена!",
    successBody: "Благодарим за поръчката за илюстрация. Ще я разгледаме и ще ти отговорим в рамките на няколко дни.",
    mypage: "Виж „Моят акаунт“",
    backToShop: "Назад към магазина",
    newRequest: "Изпрати нова поръчка",
  },
  hr: {
    back: "Natrag u trgovinu",
    title: "Ilustracija po narudžbi",
    subtitle: "Ilustracije F1 po mjeri i po narudžbi",
    howTitle: "Kako funkcionira",
    steps: ["Narudžba","Pregled","Ponuda","Odobrenje","Ugovor","Izrada","Provjera","Plaćanje","Dostava"],
    loginPrompt: "Prijavi se i pošalji narudžbu ilustracije.",
    loginBtn: "Prijavi se i nastavi",
    detailLabel: "Detalji narudžbe *",
    detailPlaceholder: "Opiši svoju narudžbu: vozač, utrka, stil i drugo.",
    budgetLabel: "Proračun (JPY)",
    budgetNote: "neobavezno",
    budgetPlaceholder: "npr. 5000",
    submit: "Pošalji narudžbu",
    submitting: "Šalje se...",
    successTitle: "Narudžba je poslana!",
    successBody: "Hvala na narudžbi ilustracije. Pregledat ćemo je i odgovoriti u roku od nekoliko dana.",
    mypage: "Pogledaj „Moj račun“",
    backToShop: "Natrag u trgovinu",
    newRequest: "Pošalji novu narudžbu",
  },
  sl: {
    back: "Nazaj v trgovino",
    title: "Ilustracija po naročilu",
    subtitle: "Ilustracije F1 po meri in po naročilu",
    howTitle: "Kako deluje",
    steps: ["Naročilo","Pregled","Ponudba","Odobritev","Pogodba","Izdelava","Preverjanje","Plačilo","Dostava"],
    loginPrompt: "Prijavi se in pošlji naročilo ilustracije.",
    loginBtn: "Prijavi se in nadaljuj",
    detailLabel: "Podrobnosti naročila *",
    detailPlaceholder: "Opiši svoje naročilo: dirkač, dirka, slog in drugo.",
    budgetLabel: "Proračun (JPY)",
    budgetNote: "neobvezno",
    budgetPlaceholder: "npr. 5000",
    submit: "Pošlji naročilo",
    submitting: "Pošiljanje...",
    successTitle: "Naročilo je poslano!",
    successBody: "Hvala za naročilo ilustracije. Pregledali ga bomo in odgovorili v nekaj dneh.",
    mypage: "Oglej si »Moj račun«",
    backToShop: "Nazaj v trgovino",
    newRequest: "Pošlji novo naročilo",
  },
  lt: {
    back: "Atgal į parduotuvę",
    title: "Iliustracija pagal užsakymą",
    subtitle: "Individualios F1 iliustracijos pagal užsakymą",
    howTitle: "Kaip tai veikia",
    steps: ["Užsakymas","Peržiūra","Pasiūlymas","Patvirtinimas","Sutartis","Kūrimas","Patikrinimas","Mokėjimas","Pristatymas"],
    loginPrompt: "Prisijunk ir pateik iliustracijos užsakymą.",
    loginBtn: "Prisijunk ir tęsk",
    detailLabel: "Užsakymo detalės *",
    detailPlaceholder: "Aprašyk savo užsakymą: lenktynininką, lenktynes, stilių ir kt.",
    budgetLabel: "Biudžetas (JPY)",
    budgetNote: "neprivaloma",
    budgetPlaceholder: "pvz., 5000",
    submit: "Siųsti užsakymą",
    submitting: "Siunčiama...",
    successTitle: "Užsakymas išsiųstas!",
    successBody: "Ačiū už iliustracijos užsakymą. Peržiūrėsime jį ir atsakysime per kelias dienas.",
    mypage: "Peržiūrėti „Mano paskyra“",
    backToShop: "Atgal į parduotuvę",
    newRequest: "Siųsti naują užsakymą",
  },
  lv: {
    back: "Atpakaļ uz veikalu",
    title: "Pasūtījuma ilustrācija",
    subtitle: "Individuālas F1 ilustrācijas pēc pasūtījuma",
    howTitle: "Kā tas darbojas",
    steps: ["Pasūtījums","Pārskatīšana","Piedāvājums","Apstiprināšana","Līgums","Izstrāde","Pārbaude","Maksājums","Piegāde"],
    loginPrompt: "Piesakies un iesniedz ilustrācijas pasūtījumu.",
    loginBtn: "Piesakies un turpini",
    detailLabel: "Pasūtījuma detaļas *",
    detailPlaceholder: "Apraksti savu pasūtījumu: pilotu, sacīkstes, stilu u. c.",
    budgetLabel: "Budžets (JPY)",
    budgetNote: "nav obligāti",
    budgetPlaceholder: "piem., 5000",
    submit: "Sūtīt pasūtījumu",
    submitting: "Tiek sūtīts...",
    successTitle: "Pasūtījums nosūtīts!",
    successBody: "Paldies par ilustrācijas pasūtījumu. Mēs to pārskatīsim un atbildēsim dažu dienu laikā.",
    mypage: "Skatīt sadaļu „Mans konts“",
    backToShop: "Atpakaļ uz veikalu",
    newRequest: "Sūtīt jaunu pasūtījumu",
  },
};

export default function CommissionPage() {
  const router = useRouter();
  const { language: lang, localize} = useLanguage();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [detail, setDetail] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    const checkUser = async () => {
      if (!supabase) { setLoading(false); return; }
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setLoading(false);
    };
    checkUser();
  }, []);

  const c = t[lang];

  const handleSubmit = async () => {
    if (!supabase) return;
    if (!user) { router.push(localize("/shop/auth/login")); return; }
    if (!detail.trim()) { setError(lang === "ja" ? "依頼内容を入力してください" : lang === "zh" ? "请填写委托内容" : lang === "es" ? "Describe tu encargo" : lang === "fr" ? "Décrivez votre commande" : lang === "de" ? "Beschreiben Sie Ihren Auftrag" : lang === "it" ? "Descrivi la tua commissione" : lang === "pt" ? "Descreva sua encomenda" : lang === "nl" ? "Beschrijf je bestelling" : lang === "ko" ? "의뢰 내용을 적어 주세요" : lang === "ar" ? "يرجى وصف طلبك" : lang === "hu" ? "Írd le a rendelésedet" : lang === "ro" ? "Descrie comanda ta" : lang === "sk" ? "Popíš svoju objednávku" : lang === "bg" ? "Опиши поръчката си" : lang === "hr" ? "Opiši svoju narudžbu" : lang === "sl" ? "Opiši svoje naročilo" : lang === "lt" ? "Aprašyk savo užsakymą" : lang === "lv" ? "Apraksti savu pasūtījumu" : lang === "no" ? "Beskriv bestillingen din" : lang === "fi" ? "Kuvaile tilauksesi" : lang === "da" ? "Beskriv din bestilling" : lang === "sv" ? "Beskriv din beställning" : lang === "pl" ? "Proszę opisać swoje zamówienie" : lang === "tr" ? "Lütfen isteğinizi açıklayın" : lang === "ru" ? "Опишите ваш заказ" : "Please describe your request"); return; }
    setSubmitting(true);
    setError("");
    const { error: dbError } = await supabase.from("commissions").insert({
      user_id: user.id,
      detail: detail.trim(),
      budget: budget ? parseInt(budget) : null,
      status: "requested",
    });
    if (dbError) { setError(dbError.message); setSubmitting(false); }
    else setSubmitted(true);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black" />
    </div>
  );

  if (submitted) return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-black mb-4">{c.successTitle}</h1>
        <p className="text-gray-500 text-sm mb-8">{c.successBody}</p>
        <div className="flex gap-3 justify-center">
          <Link href={localize("/shop/mypage")} className="px-6 py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors">{c.mypage}</Link>
          <Link href={localize("/shop")} className="px-6 py-3 border border-black rounded-xl text-sm font-bold hover:bg-black hover:text-white transition-colors">{c.backToShop}</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-2">
        <Link href={localize("/shop")} className="text-sm text-gray-400 hover:text-black transition-colors">{c.back}</Link>
        <LanguageSwitcher />
      </div>
      <div className="mb-10 mt-4">
        <h1 className="text-3xl font-black tracking-tight rtl:tracking-normaler mb-2">{c.title}</h1>
        <p className="text-gray-500 text-sm">{c.subtitle}</p>
      </div>
      <div className="bg-gray-50 rounded-2xl p-6 mb-8">
        <h2 className="font-black text-xs uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-4">{c.howTitle}</h2>
        <div className="flex flex-wrap gap-2">
          {c.steps.map((s, i) => (
            <div key={i} className="flex items-center gap-1">
              {i > 0 && <span className="text-gray-300 text-xs inline-block rtl:-scale-x-100">&#8594;</span>}
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${i === 0 ? "bg-black text-white" : "bg-white border border-black/10 text-gray-500"}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>
      {!user ? (
        <div className="border border-black/10 rounded-2xl p-8 text-center">
          <p className="text-gray-600 mb-4 text-sm">{c.loginPrompt}</p>
          <Link href={localize("/shop/auth/login")} className="inline-block bg-black text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors">{c.loginBtn}</Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-3">{c.detailLabel}</label>
            <textarea value={detail} onChange={(e) => setDetail(e.target.value)} rows={6}
              className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black resize-none"
              placeholder={c.detailPlaceholder} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-3">
              {c.budgetLabel} <span className="normal-case font-normal text-gray-400">- {c.budgetNote}</span>
            </label>
            <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)}
              className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
              placeholder={c.budgetPlaceholder} />
          </div>
          {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>}
          <button onClick={handleSubmit} disabled={submitting || !detail.trim()}
            className="w-full bg-black text-white rounded-xl py-4 font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
            {submitting ? c.submitting : c.submit}
          </button>
        </div>
      )}
    </div>
  );
}
