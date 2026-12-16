"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  awaiting_payment: "bg-orange-100 text-orange-700",
  paid: "bg-green-100 text-green-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-100 text-red-700",
  requested: "bg-yellow-100 text-yellow-700",
  reviewing: "bg-blue-100 text-blue-700",
  quoted: "bg-purple-100 text-purple-700",
  approved: "bg-green-100 text-green-700",
  agreement_sent: "bg-orange-100 text-orange-700",
  agreed: "bg-green-100 text-green-700",
  in_progress: "bg-blue-100 text-blue-700",
  checking: "bg-yellow-100 text-yellow-700",
  completed: "bg-gray-100 text-gray-600",
};

const STATUS_LABELS: Record<string, { ja: string; en: string; zh: string; es: string; fr: string; de: string; it: string; pt: string; nl: string; ko: string; ar: string; ru: string; tr: string; pl: string; sv: string; da: string; fi: string; no: string; hu: string; ro: string; sk: string; bg: string; hr: string; sl: string; lt: string; lv: string }> = {
  pending: { ja: "未処理", en: "Pending", zh: "待处理", es: "Pendiente", fr: "En attente", de: "Ausstehend", it: "In attesa", pt: "Pendente", nl: "In behandeling", ko: "처리 대기", ar: "قيد الانتظار", ru: "В ожидании", tr: "Beklemede", pl: "Oczekujące", sv: "Väntande", da: "Afventer", fi: "Odottaa", no: "Venter", hu: "Függőben", ro: "În așteptare", sk: "Čaká", bg: "Чака", hr: "Na čekanju", sl: "V čakanju", lt: "Laukiama", lv: "Gaida" },
  awaiting_payment: { ja: "決済待ち", en: "Awaiting Payment", zh: "待付款", es: "En espera de pago", fr: "En attente de paiement", de: "Warten auf Zahlung", it: "In attesa di pagamento", pt: "Aguardando pagamento", nl: "Wacht op betaling", ko: "결제 대기", ar: "بانتظار الدفع", ru: "Ожидание оплаты", tr: "Ödeme Bekleniyor", pl: "Oczekiwanie na płatność", sv: "Väntar på betalning", da: "Afventer betaling", fi: "Odottaa maksua", no: "Venter på betaling", hu: "Fizetésre vár", ro: "În așteptare de plată", sk: "Čaká na platbu", bg: "Чака плащане", hr: "Čeka plaćanje", sl: "Čaka na plačilo", lt: "Laukiama apmokėjimo", lv: "Gaida apmaksu" },
  paid: { ja: "決済済", en: "Paid", zh: "已付款", es: "Pagado", fr: "Payée", de: "Bezahlt", it: "Pagato", pt: "Pago", nl: "Betaald", ko: "결제 완료", ar: "تم الدفع", ru: "Оплачено", tr: "Ödendi", pl: "Opłacone", sv: "Betald", da: "Betalt", fi: "Maksettu", no: "Betalt", hu: "Fizetve", ro: "Plătit", sk: "Zaplatené", bg: "Платено", hr: "Plaćeno", sl: "Plačano", lt: "Apmokėta", lv: "Apmaksāts" },
  processing: { ja: "処理中", en: "Processing", zh: "处理中", es: "En proceso", fr: "En cours de traitement", de: "In Bearbeitung", it: "In elaborazione", pt: "Em processamento", nl: "In verwerking", ko: "처리 중", ar: "قيد المعالجة", ru: "Обработка", tr: "İşleniyor", pl: "W trakcie realizacji", sv: "Bearbetas", da: "Behandles", fi: "Käsitellään", no: "Behandles", hu: "Feldolgozás alatt", ro: "În procesare", sk: "Spracúva sa", bg: "Обработва се", hr: "U obradi", sl: "V obdelavi", lt: "Apdorojama", lv: "Tiek apstrādāts" },
  shipped: { ja: "発送済", en: "Shipped", zh: "已发货", es: "Enviado", fr: "Expédiée", de: "Versendet", it: "Spedito", pt: "Enviado", nl: "Verzonden", ko: "발송 완료", ar: "تم الشحن", ru: "Отправлено", tr: "Kargoya Verildi", pl: "Wysłane", sv: "Skickad", da: "Sendt", fi: "Lähetetty", no: "Sendt", hu: "Feladva", ro: "Expediat", sk: "Odoslané", bg: "Изпратено", hr: "Poslano", sl: "Poslano", lt: "Išsiųsta", lv: "Nosūtīts" },
  delivered: { ja: "配送完了", en: "Delivered", zh: "已送达", es: "Entregado", fr: "Livrée", de: "Geliefert", it: "Consegnato", pt: "Entregue", nl: "Geleverd", ko: "배송 완료", ar: "تم التوصيل", ru: "Доставлено", tr: "Teslim Edildi", pl: "Dostarczone", sv: "Levererad", da: "Leveret", fi: "Toimitettu", no: "Levert", hu: "Kézbesítve", ro: "Livrat", sk: "Doručené", bg: "Доставено", hr: "Dostavljeno", sl: "Dostavljeno", lt: "Pristatyta", lv: "Piegādāts" },
  cancelled: { ja: "キャンセル", en: "Cancelled", zh: "已取消", es: "Cancelado", fr: "Annulée", de: "Storniert", it: "Annullato", pt: "Cancelado", nl: "Geannuleerd", ko: "취소됨", ar: "ملغي", ru: "Отменено", tr: "İptal Edildi", pl: "Anulowane", sv: "Avbruten", da: "Annulleret", fi: "Peruttu", no: "Avlyst", hu: "Törölve", ro: "Anulat", sk: "Zrušené", bg: "Отменено", hr: "Otkazano", sl: "Preklicano", lt: "Atšaukta", lv: "Atcelts" },
  requested: { ja: "依頼済", en: "Requested", zh: "已提交委托", es: "Encargo enviado", fr: "Commande envoyée", de: "Auftrag gesendet", it: "Richiesta inviata", pt: "Solicitação enviada", nl: "Aanvraag verzonden", ko: "신청 완료", ar: "تم تقديم الطلب", ru: "Заказ отправлен", tr: "Sipariş Gönderildi", pl: "Zamówienie wysłane", sv: "Beställning skickad", da: "Bestilling sendt", fi: "Tilaus lähetetty", no: "Bestilling sendt", hu: "Rendelés elküldve", ro: "Comandă trimisă", sk: "Objednávka odoslaná", bg: "Поръчката е изпратена", hr: "Narudžba je poslana", sl: "Naročilo je poslano", lt: "Užsakymas išsiųstas", lv: "Pasūtījums nosūtīts" },
  reviewing: { ja: "審査中", en: "Reviewing", zh: "审核中", es: "En revisión", fr: "En cours d’examen", de: "In Prüfung", it: "In revisione", pt: "Em revisão", nl: "In beoordeling", ko: "검토 중", ar: "قيد المراجعة", ru: "На рассмотрении", tr: "İnceleniyor", pl: "W trakcie weryfikacji", sv: "Granskas", da: "Under gennemgang", fi: "Tarkistettavana", no: "Under vurdering", hu: "Áttekintés alatt", ro: "În analiză", sk: "Posudzuje sa", bg: "Разглежда се", hr: "U pregledu", sl: "V pregledu", lt: "Peržiūrima", lv: "Tiek pārskatīts" },
  quoted: { ja: "見積もり済", en: "Quoted", zh: "已报价", es: "Presupuestado", fr: "Devis envoyé", de: "Angebot gesendet", it: "Preventivo inviato", pt: "Orçamento enviado", nl: "Offerte verzonden", ko: "견적 발송", ar: "تم إرسال عرض السعر", ru: "Стоимость рассчитана", tr: "Fiyat Teklifi Gönderildi", pl: "Wycena wysłana", sv: "Offert skickad", da: "Tilbud sendt", fi: "Tarjous lähetetty", no: "Tilbud sendt", hu: "Árajánlat elküldve", ro: "Ofertă trimisă", sk: "Cenová ponuka odoslaná", bg: "Офертата е изпратена", hr: "Ponuda je poslana", sl: "Ponudba je poslana", lt: "Pasiūlymas išsiųstas", lv: "Piedāvājums nosūtīts" },
  approved: { ja: "承認済", en: "Approved", zh: "已确认", es: "Aprobado", fr: "Approuvée", de: "Freigegeben", it: "Approvato", pt: "Aprovado", nl: "Goedgekeurd", ko: "승인됨", ar: "تمت الموافقة", ru: "Подтверждено", tr: "Onaylandı", pl: "Zatwierdzone", sv: "Godkänd", da: "Godkendt", fi: "Hyväksytty", no: "Godkjent", hu: "Jóváhagyva", ro: "Aprobat", sk: "Schválené", bg: "Одобрено", hr: "Odobreno", sl: "Odobreno", lt: "Patvirtinta", lv: "Apstiprināts" },
  agreement_sent: { ja: "契約送付済", en: "Agreement Sent", zh: "协议已发送", es: "Acuerdo enviado", fr: "Accord envoyé", de: "Vereinbarung gesendet", it: "Accordo inviato", pt: "Acordo enviado", nl: "Overeenkomst verzonden", ko: "계약서 발송", ar: "تم إرسال العقد", ru: "Соглашение отправлено", tr: "Anlaşma Gönderildi", pl: "Umowa wysłana", sv: "Avtal skickat", da: "Aftale sendt", fi: "Sopimus lähetetty", no: "Avtale sendt", hu: "Szerződés elküldve", ro: "Contract trimis", sk: "Zmluva odoslaná", bg: "Договорът е изпратен", hr: "Ugovor je poslan", sl: "Pogodba je poslana", lt: "Sutartis išsiųsta", lv: "Līgums nosūtīts" },
  agreed: { ja: "契約完了", en: "Agreed", zh: "协议已签订", es: "Acuerdo firmado", fr: "Accord signé", de: "Vereinbarung unterzeichnet", it: "Accordo firmato", pt: "Acordo assinado", nl: "Overeenkomst ondertekend", ko: "계약 완료", ar: "اكتمل العقد", ru: "Согласовано", tr: "Anlaşma İmzalandı", pl: "Umowa podpisana", sv: "Avtal undertecknat", da: "Aftale underskrevet", fi: "Sopimus allekirjoitettu", no: "Avtale signert", hu: "Szerződés aláírva", ro: "Contract semnat", sk: "Zmluva podpísaná", bg: "Договорът е подписан", hr: "Ugovor je potpisan", sl: "Pogodba je podpisana", lt: "Sutartis pasirašyta", lv: "Līgums parakstīts" },
  in_progress: { ja: "制作中", en: "In Progress", zh: "制作中", es: "En producción", fr: "En production", de: "In Produktion", it: "In produzione", pt: "Em produção", nl: "In productie", ko: "제작 중", ar: "قيد التنفيذ", ru: "В работе", tr: "Üretimde", pl: "W trakcie tworzenia", sv: "Under produktion", da: "Under produktion", fi: "Tuotannossa", no: "Under produksjon", hu: "Készítés alatt", ro: "În lucru", sk: "V príprave", bg: "В подготовка", hr: "U pripremi", sl: "V pripravi", lt: "Ruošiama", lv: "Tiek gatavots" },
  checking: { ja: "確認中", en: "Checking", zh: "确认中", es: "En revisión", fr: "En cours d’examen", de: "In Prüfung", it: "In revisione", pt: "Em revisão", nl: "In beoordeling", ko: "검토 중", ar: "قيد المراجعة", ru: "На проверке", tr: "Kontrol Ediliyor", pl: "W trakcie sprawdzania", sv: "Kontrolleras", da: "Under kontrol", fi: "Tarkistettavana", no: "Under vurdering", hu: "Ellenőrzés alatt", ro: "În verificare", sk: "Kontroluje sa", bg: "Проверява се", hr: "U provjeri", sl: "V preverjanju", lt: "Tikrinama", lv: "Tiek pārbaudīts" },
  completed: { ja: "完了", en: "Completed", zh: "已完成", es: "Completado", fr: "Terminée", de: "Abgeschlossen", it: "Completato", pt: "Concluído", nl: "Voltooid", ko: "완료", ar: "مكتمل", ru: "Завершено", tr: "Tamamlandı", pl: "Ukończone", sv: "Slutförd", da: "Fuldført", fi: "Valmis", no: "Fullført", hu: "Befejezve", ro: "Finalizat", sk: "Dokončené", bg: "Завършено", hr: "Dovršeno", sl: "Dokončano", lt: "Baigta", lv: "Pabeigts" },
};

const t = {
  ja: {
    title: "マイページ",
    backToShop: "ショップに戻る",
    loading: "読み込み中...",
    tabs: {
      orders: "注文履歴",
      commissions: "コミッション",
      profile: "プロフィール",
    },
    orders: {
      empty: "注文履歴がありません",
      goShop: "ショップで呆品を見る",
      items: "商品",
      total: "合計",
      digital: "デジタル商品",
      code: "コード",
      copy: "コピー",
      copied: "コピーしました",
      url: "URLを開く",
    },
    commissions: {
      empty: "コミッションの依頼がありません",
      request: "イラストを依頼する",
      detail: "依頼内容",
      budget: "予算",
      yen: "円",
      noBudget: "未指定",
      requestedAt: "依頼日",
    },
    profile: {
      email: "メールアドレス",
      displayId: "ユーザーID",
      displayName: "表示名",
      lastName: "姓",
      firstName: "名",
      postalCode: "郵便番号",
      prefecture: "都道府県",
      city: "市区町村",
      address1: "住所（1）",
      address2: "住所（2）",
      country: "国",
      edit: "編集",
      save: "保存",
      saving: "保存中...",
      cancel: "キャンセル",
      search: "検索",
      optional: "任意",
      logout: "ログアウト",
      loggingOut: "ログアウト中...",
      address2Note: "任意",
      userIdNote: "尊称・ハンドル名（@なし）",
    },
  },
  en: {
    title: "My Page",
    backToShop: "Back to Shop",
    loading: "Loading...",
    tabs: {
      orders: "Order History",
      commissions: "Commissions",
      profile: "Profile",
    },
    orders: {
      empty: "No order history",
      goShop: "Browse the Shop",
      items: "Items",
      total: "Total",
      digital: "Digital Product",
      code: "Code",
      copy: "Copy",
      copied: "Copied!",
      url: "Open URL",
    },
    commissions: {
      empty: "No commission requests",
      request: "Request an Illustration",
      detail: "Request Details",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Not specified",
      requestedAt: "Requested",
    },
    profile: {
      email: "Email",
      displayId: "User ID",
      displayName: "Display Name",
      lastName: "Last Name",
      firstName: "First Name",
      postalCode: "Postal Code",
      prefecture: "Prefecture",
      city: "City / Town",
      address1: "Address Line 1",
      address2: "Address Line 2",
      country: "Country",
      edit: "Edit",
      save: "Save",
      saving: "Saving...",
      cancel: "Cancel",
      search: "Search",
      optional: "optional",
      logout: "Log Out",
      loggingOut: "Logging out...",
      address2Note: "optional",
      userIdNote: "Handle / username (without @)",
    },
  },
  zh: {
    title: "我的页面",
    backToShop: "返回商店",
    loading: "加载中...",
    tabs: {
      orders: "订单记录",
      commissions: "约稿委托",
      profile: "个人资料",
    },
    orders: {
      empty: "暂无订单记录",
      goShop: "浏览商店",
      items: "商品",
      total: "总计",
      digital: "数字商品",
      code: "兑换码",
      copy: "复制",
      copied: "已复制！",
      url: "打开链接",
    },
    commissions: {
      empty: "暂无约稿委托",
      request: "委托插画",
      detail: "委托内容",
      budget: "预算",
      yen: "日元",
      noBudget: "未指定",
      requestedAt: "委托日期",
    },
    profile: {
      email: "邮箱地址",
      displayId: "用户 ID",
      displayName: "显示名称",
      lastName: "姓",
      firstName: "名",
      postalCode: "邮政编码",
      prefecture: "都道府县",
      city: "市／区",
      address1: "地址（1）",
      address2: "地址（2）",
      country: "国家",
      edit: "编辑",
      save: "保存",
      saving: "保存中...",
      cancel: "取消",
      search: "搜索",
      optional: "可选",
      logout: "退出登录",
      loggingOut: "退出中...",
      address2Note: "可选",
      userIdNote: "用户名／昵称（不含 @）",
    },
  },
  es: {
    title: "Mi página",
    backToShop: "Volver a la tienda",
    loading: "Cargando...",
    tabs: {
      orders: "Historial de pedidos",
      commissions: "Encargos",
      profile: "Perfil",
    },
    orders: {
      empty: "Sin historial de pedidos",
      goShop: "Explorar la tienda",
      items: "Artículos",
      total: "Total",
      digital: "Producto digital",
      code: "Código",
      copy: "Copiar",
      copied: "¡Copiado!",
      url: "Abrir URL",
    },
    commissions: {
      empty: "Sin encargos",
      request: "Encargar una ilustración",
      detail: "Detalles del encargo",
      budget: "Presupuesto",
      yen: "JPY",
      noBudget: "Sin especificar",
      requestedAt: "Fecha del encargo",
    },
    profile: {
      email: "Correo electrónico",
      displayId: "ID de usuario",
      displayName: "Nombre visible",
      lastName: "Apellidos",
      firstName: "Nombre",
      postalCode: "Código postal",
      prefecture: "Prefectura",
      city: "Ciudad / localidad",
      address1: "Dirección (línea 1)",
      address2: "Dirección (línea 2)",
      country: "País",
      edit: "Editar",
      save: "Guardar",
      saving: "Guardando...",
      cancel: "Cancelar",
      search: "Buscar",
      optional: "opcional",
      logout: "Cerrar sesión",
      loggingOut: "Cerrando sesión...",
      address2Note: "opcional",
      userIdNote: "Nombre de usuario (sin @)",
    },
  },
  fr: {
    title: "Mon compte",
    backToShop: "Retour à la boutique",
    loading: "Chargement...",
    tabs: {
      orders: "Historique des commandes",
      commissions: "Commandes d’illustrations",
      profile: "Profil",
    },
    orders: {
      empty: "Aucun historique de commandes",
      goShop: "Explorer la boutique",
      items: "Articles",
      total: "Total",
      digital: "Produit numérique",
      code: "Code",
      copy: "Copier",
      copied: "Copié !",
      url: "Ouvrir l’URL",
    },
    commissions: {
      empty: "Aucune commande d’illustration",
      request: "Commander une illustration",
      detail: "Détails de la commande",
      budget: "Devis",
      yen: "JPY",
      noBudget: "Non précisé",
      requestedAt: "Date de la commande",
    },
    profile: {
      email: "Adresse e-mail",
      displayId: "Identifiant utilisateur",
      displayName: "Nom affiché",
      lastName: "Nom de famille",
      firstName: "Prénom",
      postalCode: "Code postal",
      prefecture: "Préfecture",
      city: "Ville / commune",
      address1: "Adresse (ligne 1)",
      address2: "Adresse (ligne 2)",
      country: "Pays",
      edit: "Modifier",
      save: "Enregistrer",
      saving: "Enregistrement...",
      cancel: "Annuler",
      search: "Rechercher",
      optional: "facultatif",
      logout: "Se déconnecter",
      loggingOut: "Déconnexion...",
      address2Note: "facultatif",
      userIdNote: "Nom d’utilisateur (sans @)",
    },
  },
  de: {
    title: "Mein Konto",
    backToShop: "Zurück zum Shop",
    loading: "Wird geladen...",
    tabs: {
      orders: "Bestellverlauf",
      commissions: "Illustrationsaufträge",
      profile: "Profil",
    },
    orders: {
      empty: "Kein Bestellverlauf",
      goShop: "Shop entdecken",
      items: "Artikel",
      total: "Gesamt",
      digital: "Digitales Produkt",
      code: "Code",
      copy: "Kopieren",
      copied: "Kopiert!",
      url: "URL öffnen",
    },
    commissions: {
      empty: "Keine Illustrationsaufträge",
      request: "Illustration beauftragen",
      detail: "Details zum Auftrag",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Nicht angegeben",
      requestedAt: "Datum des Auftrags",
    },
    profile: {
      email: "E-Mail-Adresse",
      displayId: "Benutzer-ID",
      displayName: "Angezeigter Name",
      lastName: "Nachname",
      firstName: "Vorname",
      postalCode: "Postleitzahl",
      prefecture: "Präfektur",
      city: "Stadt / Gemeinde",
      address1: "Adresse (Zeile 1)",
      address2: "Adresse (Zeile 2)",
      country: "Land",
      edit: "Bearbeiten",
      save: "Speichern",
      saving: "Wird gespeichert...",
      cancel: "Abbrechen",
      search: "Suchen",
      optional: "optional",
      logout: "Abmelden",
      loggingOut: "Abmeldung läuft...",
      address2Note: "optional",
      userIdNote: "Benutzername (ohne @)",
    },
  },
  it: {
    title: "Il mio account",
    backToShop: "Torna al negozio",
    loading: "Caricamento...",
    tabs: {
      orders: "Cronologia ordini",
      commissions: "Illustrazioni su commissione",
      profile: "Profilo",
    },
    orders: {
      empty: "Nessuna cronologia ordini",
      goShop: "Esplora il negozio",
      items: "Articoli",
      total: "Totale",
      digital: "Prodotto digitale",
      code: "Codice",
      copy: "Copia",
      copied: "Copiato!",
      url: "Apri URL",
    },
    commissions: {
      empty: "Nessuna illustrazione su commissione",
      request: "Commissiona un’illustrazione",
      detail: "Dettagli della commissione",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Non specificato",
      requestedAt: "Data della richiesta",
    },
    profile: {
      email: "Indirizzo e-mail",
      displayId: "ID utente",
      displayName: "Nome visualizzato",
      lastName: "Cognome",
      firstName: "Nome",
      postalCode: "Codice postale",
      prefecture: "Prefettura",
      city: "Città / Comune",
      address1: "Indirizzo (riga 1)",
      address2: "Indirizzo (riga 2)",
      country: "Paese",
      edit: "Modifica",
      save: "Salva",
      saving: "Salvataggio...",
      cancel: "Annulla",
      search: "Cerca",
      optional: "facoltativo",
      logout: "Esci",
      loggingOut: "Uscita in corso...",
      address2Note: "facoltativo",
      userIdNote: "Nome utente (senza @)",
    },
  },
  pt: {
    title: "Minha conta",
    backToShop: "Voltar à loja",
    loading: "Carregando...",
    tabs: {
      orders: "Histórico de pedidos",
      commissions: "Ilustrações sob encomenda",
      profile: "Perfil",
    },
    orders: {
      empty: "Nenhum histórico de pedidos",
      goShop: "Explorar a loja",
      items: "Artigos",
      total: "Total",
      digital: "Produto digital",
      code: "Código",
      copy: "Copiar",
      copied: "Copiado!",
      url: "Abrir URL",
    },
    commissions: {
      empty: "Nenhuma ilustração sob encomenda",
      request: "Encomendar uma ilustração",
      detail: "Detalhes da encomenda",
      budget: "Orçamento",
      yen: "JPY",
      noBudget: "Não especificado",
      requestedAt: "Data da solicitação",
    },
    profile: {
      email: "Endereço de e-mail",
      displayId: "ID do usuário",
      displayName: "Nome de exibição",
      lastName: "Sobrenome",
      firstName: "Nome",
      postalCode: "Código postal",
      prefecture: "Província",
      city: "Cidade / Município",
      address1: "Endereço (linha 1)",
      address2: "Endereço (linha 2)",
      country: "País",
      edit: "Editar",
      save: "Salvar",
      saving: "Salvando...",
      cancel: "Cancelar",
      search: "Buscar",
      optional: "opcional",
      logout: "Sair",
      loggingOut: "Saindo...",
      address2Note: "opcional",
      userIdNote: "Nome de usuário (sem @)",
    },
  },
  nl: {
    title: "Mijn account",
    backToShop: "Terug naar winkel",
    loading: "Laden...",
    tabs: {
      orders: "Bestelgeschiedenis",
      commissions: "Illustraties op bestelling",
      profile: "Profiel",
    },
    orders: {
      empty: "Geen bestelgeschiedenis",
      goShop: "Winkel verkennen",
      items: "Artikelen",
      total: "Totaal",
      digital: "Digitaal product",
      code: "Code",
      copy: "Kopiëren",
      copied: "Gekopieerd!",
      url: "URL openen",
    },
    commissions: {
      empty: "Geen illustraties op bestelling",
      request: "Een illustratie bestellen",
      detail: "Details van de bestelling",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Niet opgegeven",
      requestedAt: "Aanvraagdatum",
    },
    profile: {
      email: "E-mailadres",
      displayId: "Gebruikers-ID",
      displayName: "Weergavenaam",
      lastName: "Achternaam",
      firstName: "Voornaam",
      postalCode: "Postcode",
      prefecture: "Provincie",
      city: "Stad / gemeente",
      address1: "Adres (regel 1)",
      address2: "Adres (regel 2)",
      country: "Land",
      edit: "Bewerken",
      save: "Opslaan",
      saving: "Opslaan...",
      cancel: "Annuleren",
      search: "Zoeken",
      optional: "optioneel",
      logout: "Uitloggen",
      loggingOut: "Uitloggen...",
      address2Note: "optioneel",
      userIdNote: "Gebruikersnaam (zonder @)",
    },
  },
  ko: {
    title: "마이페이지",
    backToShop: "숍으로 돌아가기",
    loading: "불러오는 중...",
    tabs: {
      orders: "주문 내역",
      commissions: "일러스트 의뢰",
      profile: "프로필",
    },
    orders: {
      empty: "주문 내역이 없습니다",
      goShop: "숍 둘러보기",
      items: "상품",
      total: "합계",
      digital: "디지털 상품",
      code: "코드",
      copy: "복사",
      copied: "복사했습니다!",
      url: "URL 열기",
    },
    commissions: {
      empty: "일러스트 의뢰 내역이 없습니다",
      request: "일러스트 의뢰하기",
      detail: "의뢰 내용",
      budget: "예산",
      yen: "JPY",
      noBudget: "미지정",
      requestedAt: "신청일",
    },
    profile: {
      email: "이메일 주소",
      displayId: "사용자 ID",
      displayName: "표시 이름",
      lastName: "성",
      firstName: "이름",
      postalCode: "우편번호",
      prefecture: "도도부현",
      city: "시/군/구",
      address1: "주소 1",
      address2: "주소 2",
      country: "국가",
      edit: "수정",
      save: "저장",
      saving: "저장 중...",
      cancel: "취소",
      search: "검색",
      optional: "선택 사항",
      logout: "로그아웃",
      loggingOut: "로그아웃 중...",
      address2Note: "선택 사항",
      userIdNote: "사용자 이름 (@ 제외)",
    },
  },
  ar: {
    title: "صفحتي",
    backToShop: "العودة إلى المتجر",
    loading: "جارٍ التحميل...",
    tabs: {
      orders: "ملخص الطلب",
      commissions: "طلب رسمة",
      profile: "الملف الشخصي",
    },
    orders: {
      empty: "لا توجد طلبات",
      goShop: "تصفح المتجر",
      items: "المنتجات",
      total: "الإجمالي",
      digital: "منتج رقمي",
      code: "الرمز",
      copy: "نسخ",
      copied: "تم النسخ!",
      url: "فتح الرابط",
    },
    commissions: {
      empty: "لا توجد طلبات رسومات",
      request: "طلب رسمة",
      detail: "محتوى الطلب",
      budget: "الميزانية",
      yen: "JPY",
      noBudget: "غير محدد",
      requestedAt: "تاريخ التقديم",
    },
    profile: {
      email: "عنوان البريد الإلكتروني",
      displayId: "معرّف المستخدم",
      displayName: "اسم العرض",
      lastName: "اسم العائلة",
      firstName: "الاسم الأول",
      postalCode: "الرمز البريدي",
      prefecture: "المحافظة",
      city: "المدينة",
      address1: "العنوان 1",
      address2: "العنوان 2",
      country: "الدولة",
      edit: "تعديل",
      save: "حفظ",
      saving: "جارٍ الحفظ...",
      cancel: "إلغاء",
      search: "بحث",
      optional: "اختياري",
      logout: "تسجيل الخروج",
      loggingOut: "جارٍ تسجيل الخروج...",
      address2Note: "اختياري",
      userIdNote: "اسم المستخدم (بدون @)",
    },
  },
  ru: {
    title: "Мой аккаунт",
    backToShop: "Назад в магазин",
    loading: "Загрузка...",
    tabs: {
      orders: "История заказов",
      commissions: "Заказы иллюстраций",
      profile: "Профиль",
    },
    orders: {
      empty: "История заказов пуста",
      goShop: "Перейти в магазин",
      items: "Товары",
      total: "Итого",
      digital: "Цифровой товар",
      code: "Код",
      copy: "Копировать",
      copied: "Скопировано!",
      url: "Открыть URL",
    },
    commissions: {
      empty: "Заказов иллюстраций нет",
      request: "Заказать иллюстрацию",
      detail: "Детали заказа",
      budget: "Бюджет",
      yen: "JPY",
      noBudget: "Не указано",
      requestedAt: "Заказ отправлен",
    },
    profile: {
      email: "Электронная почта",
      displayId: "ID пользователя",
      displayName: "Отображаемое имя",
      lastName: "Фамилия",
      firstName: "Имя",
      postalCode: "Почтовый индекс",
      prefecture: "Префектура / регион",
      city: "Город",
      address1: "Адрес, строка 1",
      address2: "Адрес, строка 2",
      country: "Страна",
      edit: "Изменить",
      save: "Сохранить",
      saving: "Сохранение...",
      cancel: "Отмена",
      search: "Поиск",
      optional: "необязательно",
      logout: "Выйти",
      loggingOut: "Выход...",
      address2Note: "необязательно",
      userIdNote: "Ник / имя пользователя (без @)",
    },
  },
  tr: {
    title: "Hesabım",
    backToShop: "Mağazaya Dön",
    loading: "Yükleniyor...",
    tabs: {
      orders: "Sipariş Geçmişi",
      commissions: "İllüstrasyon Siparişleri",
      profile: "Profil",
    },
    orders: {
      empty: "Sipariş geçmişi yok",
      goShop: "Mağazaya Göz At",
      items: "Ürünler",
      total: "Toplam",
      digital: "Dijital Ürün",
      code: "Kod",
      copy: "Kopyala",
      copied: "Kopyalandı!",
      url: "URL'yi Aç",
    },
    commissions: {
      empty: "İllüstrasyon siparişi yok",
      request: "İllüstrasyon Sipariş Et",
      detail: "Sipariş Ayrıntıları",
      budget: "Bütçe",
      yen: "JPY",
      noBudget: "Belirtilmedi",
      requestedAt: "Sipariş Tarihi",
    },
    profile: {
      email: "E-posta",
      displayId: "Kullanıcı Kimliği",
      displayName: "Görünen Ad",
      lastName: "Soyadı",
      firstName: "Ad",
      postalCode: "Posta Kodu",
      prefecture: "İl / Bölge",
      city: "Şehir / İlçe",
      address1: "Adres Satırı 1",
      address2: "Adres Satırı 2",
      country: "Ülke",
      edit: "Düzenle",
      save: "Kaydet",
      saving: "Kaydediliyor...",
      cancel: "İptal",
      search: "Ara",
      optional: "isteğe bağlı",
      logout: "Çıkış Yap",
      loggingOut: "Çıkış yapılıyor...",
      address2Note: "isteğe bağlı",
      userIdNote: "Kullanıcı adı (@ olmadan)",
    },
  },
  pl: {
    title: "Moje konto",
    backToShop: "Wróć do sklepu",
    loading: "Ładowanie...",
    tabs: {
      orders: "Historia zamówień",
      commissions: "Ilustracje na zamówienie",
      profile: "Profil",
    },
    orders: {
      empty: "Brak historii zamówień",
      goShop: "Przeglądaj sklep",
      items: "Produkty",
      total: "Razem",
      digital: "Produkt cyfrowy",
      code: "Kod",
      copy: "Kopiuj",
      copied: "Skopiowano!",
      url: "Otwórz adres URL",
    },
    commissions: {
      empty: "Brak zamówień ilustracji",
      request: "Zamów ilustrację",
      detail: "Szczegóły zamówienia",
      budget: "Budżet",
      yen: "JPY",
      noBudget: "Nie określono",
      requestedAt: "Data zamówienia",
    },
    profile: {
      email: "E-mail",
      displayId: "ID użytkownika",
      displayName: "Nazwa wyświetlana",
      lastName: "Nazwisko",
      firstName: "Imię",
      postalCode: "Kod pocztowy",
      prefecture: "Prefektura",
      city: "Miasto / miejscowość",
      address1: "Adres, linia 1",
      address2: "Adres, linia 2",
      country: "Kraj",
      edit: "Edytuj",
      save: "Zapisz",
      saving: "Zapisywanie...",
      cancel: "Anuluj",
      search: "Szukaj",
      optional: "opcjonalnie",
      logout: "Wyloguj się",
      loggingOut: "Wylogowywanie...",
      address2Note: "opcjonalnie",
      userIdNote: "Nazwa użytkownika (bez @)",
    },
  },
  sv: {
    title: "Mitt konto",
    backToShop: "Tillbaka till butiken",
    loading: "Laddar...",
    tabs: {
      orders: "Orderhistorik",
      commissions: "Illustrationer på beställning",
      profile: "Profil",
    },
    orders: {
      empty: "Ingen orderhistorik",
      goShop: "Bläddra i butiken",
      items: "Produkter",
      total: "Totalt",
      digital: "Digital produkt",
      code: "Kod",
      copy: "Kopiera",
      copied: "Kopierat!",
      url: "Öppna URL",
    },
    commissions: {
      empty: "Inga illustrationsbeställningar",
      request: "Beställ en illustration",
      detail: "Beställningsdetaljer",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Ej angivet",
      requestedAt: "Beställningsdatum",
    },
    profile: {
      email: "E-post",
      displayId: "Användar-ID",
      displayName: "Visningsnamn",
      lastName: "Efternamn",
      firstName: "Förnamn",
      postalCode: "Postnummer",
      prefecture: "Prefektur",
      city: "Stad / ort",
      address1: "Adressrad 1",
      address2: "Adressrad 2",
      country: "Land",
      edit: "Redigera",
      save: "Spara",
      saving: "Sparar...",
      cancel: "Avbryt",
      search: "Sök",
      optional: "valfritt",
      logout: "Logga ut",
      loggingOut: "Loggar ut...",
      address2Note: "valfritt",
      userIdNote: "Användarnamn (utan @)",
    },
  },
  da: {
    title: "Min konto",
    backToShop: "Tilbage til butikken",
    loading: "Indlæser...",
    tabs: {
      orders: "Ordrehistorik",
      commissions: "Illustrationer på bestilling",
      profile: "Profil",
    },
    orders: {
      empty: "Ingen ordrehistorik",
      goShop: "Gennemse butikken",
      items: "Produkter",
      total: "Total",
      digital: "Digitalt produkt",
      code: "Kode",
      copy: "Kopiér",
      copied: "Kopieret!",
      url: "Åbn URL",
    },
    commissions: {
      empty: "Ingen illustrationsbestillinger",
      request: "Bestil en illustration",
      detail: "Bestillingsdetaljer",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Ikke angivet",
      requestedAt: "Bestillingsdato",
    },
    profile: {
      email: "E-mail",
      displayId: "Bruger-ID",
      displayName: "Visningsnavn",
      lastName: "Efternavn",
      firstName: "Fornavn",
      postalCode: "Postnummer",
      prefecture: "Præfektur",
      city: "By / sted",
      address1: "Adresselinje 1",
      address2: "Adresselinje 2",
      country: "Land",
      edit: "Rediger",
      save: "Gem",
      saving: "Gemmer...",
      cancel: "Annuller",
      search: "Søg",
      optional: "valgfrit",
      logout: "Log ud",
      loggingOut: "Logger ud...",
      address2Note: "valgfrit",
      userIdNote: "Brugernavn (uden @)",
    },
  },
  fi: {
    title: "Oma tili",
    backToShop: "Takaisin kauppaan",
    loading: "Ladataan...",
    tabs: {
      orders: "Tilaushistoria",
      commissions: "Tilauskuvitukset",
      profile: "Profiili",
    },
    orders: {
      empty: "Ei tilaushistoriaa",
      goShop: "Selaa kauppaa",
      items: "Tuotteet",
      total: "Yhteensä",
      digital: "Digitaalinen tuote",
      code: "Koodi",
      copy: "Kopioi",
      copied: "Kopioitu!",
      url: "Avaa URL",
    },
    commissions: {
      empty: "Ei kuvitustilauksia",
      request: "Tilaa kuvitus",
      detail: "Tilauksen tiedot",
      budget: "Budjetti",
      yen: "JPY",
      noBudget: "Ei ilmoitettu",
      requestedAt: "Tilauspäivämäärä",
    },
    profile: {
      email: "Sähköposti",
      displayId: "Käyttäjätunnus",
      displayName: "Näyttönimi",
      lastName: "Sukunimi",
      firstName: "Etunimi",
      postalCode: "Postinumero",
      prefecture: "Prefektuuri",
      city: "Kaupunki / paikkakunta",
      address1: "Osoiterivi 1",
      address2: "Osoiterivi 2",
      country: "Maa",
      edit: "Muokkaa",
      save: "Tallenna",
      saving: "Tallennetaan...",
      cancel: "Peruuta",
      search: "Hae",
      optional: "valinnainen",
      logout: "Kirjaudu ulos",
      loggingOut: "Kirjaudutaan ulos...",
      address2Note: "valinnainen",
      userIdNote: "Käyttäjänimi (ilman @-merkkiä)",
    },
  },
  no: {
    title: "Min konto",
    backToShop: "Tilbake til butikken",
    loading: "Laster...",
    tabs: {
      orders: "Ordrehistorikk",
      commissions: "Illustrasjoner på bestilling",
      profile: "Profil",
    },
    orders: {
      empty: "Ingen ordrehistorikk",
      goShop: "Utforsk butikken",
      items: "Produkter",
      total: "Totalt",
      digital: "Digitalt produkt",
      code: "Kode",
      copy: "Kopier",
      copied: "Kopiert!",
      url: "Åpne URL",
    },
    commissions: {
      empty: "Ingen illustrasjonsbestillinger",
      request: "Bestill en illustrasjon",
      detail: "Bestillingsdetaljer",
      budget: "Budsjett",
      yen: "JPY",
      noBudget: "Ikke angitt",
      requestedAt: "Bestillingsdato",
    },
    profile: {
      email: "E-post",
      displayId: "Bruker-ID",
      displayName: "Visningsnavn",
      lastName: "Etternavn",
      firstName: "Fornavn",
      postalCode: "Postnummer",
      prefecture: "Prefektur",
      city: "By / sted",
      address1: "Adresselinje 1",
      address2: "Adresselinje 2",
      country: "Land",
      edit: "Rediger",
      save: "Lagre",
      saving: "Lagrer...",
      cancel: "Avbryt",
      search: "Søk",
      optional: "valgfritt",
      logout: "Logg ut",
      loggingOut: "Logger ut...",
      address2Note: "valgfritt",
      userIdNote: "Brukernavn (uten @)",
    },
  },
  hu: {
    title: "Fiókom",
    backToShop: "Vissza a boltba",
    loading: "Betöltés...",
    tabs: {
      orders: "Rendelési előzmények",
      commissions: "Illusztrációk rendelésre",
      profile: "Profil",
    },
    orders: {
      empty: "Nincsenek rendelési előzmények",
      goShop: "Fedezd fel a boltot",
      items: "Termékek",
      total: "Összesen",
      digital: "Digitális termék",
      code: "Kód",
      copy: "Másolás",
      copied: "Másolva!",
      url: "URL megnyitása",
    },
    commissions: {
      empty: "Nincsenek illusztrációs rendelések",
      request: "Illusztráció rendelése",
      detail: "Rendelés részletei",
      budget: "Költségkeret",
      yen: "JPY",
      noBudget: "Nincs megadva",
      requestedAt: "Rendelés dátuma",
    },
    profile: {
      email: "E-mail",
      displayId: "Felhasználói azonosító",
      displayName: "Megjelenítendő név",
      lastName: "Vezetéknév",
      firstName: "Keresztnév",
      postalCode: "Irányítószám",
      prefecture: "Prefektúra",
      city: "Város / település",
      address1: "Cím 1. sor",
      address2: "Cím 2. sor",
      country: "Ország",
      edit: "Szerkesztés",
      save: "Mentés",
      saving: "Mentés...",
      cancel: "Mégse",
      search: "Keresés",
      optional: "nem kötelező",
      logout: "Kijelentkezés",
      loggingOut: "Kijelentkezés...",
      address2Note: "nem kötelező",
      userIdNote: "Felhasználónév (@ nélkül)",
    },
  },
  ro: {
    title: "Contul meu",
    backToShop: "Înapoi la magazin",
    loading: "Se încarcă...",
    tabs: {
      orders: "Istoricul comenzilor",
      commissions: "Ilustrații la comandă",
      profile: "Profil",
    },
    orders: {
      empty: "Nu există istoric de comenzi",
      goShop: "Descoperă magazinul",
      items: "Produse",
      total: "Total",
      digital: "Produs digital",
      code: "Cod",
      copy: "Copiază",
      copied: "Copiat!",
      url: "Deschide URL-ul",
    },
    commissions: {
      empty: "Nu există comenzi de ilustrații",
      request: "Comandă o ilustrație",
      detail: "Detaliile comenzii",
      budget: "Buget",
      yen: "JPY",
      noBudget: "Nespecificat",
      requestedAt: "Data comenzii",
    },
    profile: {
      email: "E-mail",
      displayId: "ID utilizator",
      displayName: "Nume afișat",
      lastName: "Nume de familie",
      firstName: "Prenume",
      postalCode: "Cod poștal",
      prefecture: "Prefectură",
      city: "Oraș / localitate",
      address1: "Adresă, linia 1",
      address2: "Adresă, linia 2",
      country: "Țară",
      edit: "Editează",
      save: "Salvează",
      saving: "Se salvează...",
      cancel: "Anulează",
      search: "Caută",
      optional: "opțional",
      logout: "Deconectare",
      loggingOut: "Se deconectează...",
      address2Note: "opțional",
      userIdNote: "Nume de utilizator (fără @)",
    },
  },
  sk: {
    title: "Môj účet",
    backToShop: "Späť do obchodu",
    loading: "Načítava sa...",
    tabs: {
      orders: "História objednávok",
      commissions: "Ilustrácie na objednávku",
      profile: "Profil",
    },
    orders: {
      empty: "Žiadna história objednávok",
      goShop: "Preskúmať obchod",
      items: "Produkty",
      total: "Celkom",
      digital: "Digitálny produkt",
      code: "Kód",
      copy: "Kopírovať",
      copied: "Skopírované!",
      url: "Otvoriť URL",
    },
    commissions: {
      empty: "Žiadne objednávky ilustrácií",
      request: "Objednať ilustráciu",
      detail: "Podrobnosti objednávky",
      budget: "Rozpočet",
      yen: "JPY",
      noBudget: "Neurčené",
      requestedAt: "Dátum objednávky",
    },
    profile: {
      email: "E-mail",
      displayId: "ID používateľa",
      displayName: "Zobrazované meno",
      lastName: "Priezvisko",
      firstName: "Meno",
      postalCode: "PSČ",
      prefecture: "Prefektúra",
      city: "Mesto / obec",
      address1: "Adresa, riadok 1",
      address2: "Adresa, riadok 2",
      country: "Krajina",
      edit: "Upraviť",
      save: "Uložiť",
      saving: "Ukladá sa...",
      cancel: "Zrušiť",
      search: "Hľadať",
      optional: "voliteľné",
      logout: "Odhlásiť sa",
      loggingOut: "Odhlasuje sa...",
      address2Note: "voliteľné",
      userIdNote: "Používateľské meno (bez @)",
    },
  },
  bg: {
    title: "Моят акаунт",
    backToShop: "Назад към магазина",
    loading: "Зарежда се...",
    tabs: {
      orders: "История на поръчките",
      commissions: "Илюстрации по поръчка",
      profile: "Профил",
    },
    orders: {
      empty: "Няма история на поръчките",
      goShop: "Разгледай магазина",
      items: "Продукти",
      total: "Общо",
      digital: "Дигитален продукт",
      code: "Код",
      copy: "Копирай",
      copied: "Копирано!",
      url: "Отвори URL",
    },
    commissions: {
      empty: "Няма поръчки за илюстрации",
      request: "Поръчай илюстрация",
      detail: "Подробности за поръчката",
      budget: "Бюджет",
      yen: "JPY",
      noBudget: "Неопределено",
      requestedAt: "Дата на поръчката",
    },
    profile: {
      email: "Имейл",
      displayId: "ID на потребител",
      displayName: "Показвано име",
      lastName: "Фамилия",
      firstName: "Име",
      postalCode: "Пощенски код",
      prefecture: "Префектура",
      city: "Град / населено място",
      address1: "Адрес, ред 1",
      address2: "Адрес, ред 2",
      country: "Държава",
      edit: "Редактирай",
      save: "Запази",
      saving: "Запазва се...",
      cancel: "Отмени",
      search: "Търси",
      optional: "по избор",
      logout: "Излез",
      loggingOut: "Излизане...",
      address2Note: "по избор",
      userIdNote: "Потребителско име (без @)",
    },
  },
  hr: {
    title: "Moj račun",
    backToShop: "Natrag u trgovinu",
    loading: "Učitavanje...",
    tabs: {
      orders: "Povijest narudžbi",
      commissions: "Ilustracije po narudžbi",
      profile: "Profil",
    },
    orders: {
      empty: "Nema povijesti narudžbi",
      goShop: "Pregledaj trgovinu",
      items: "Proizvodi",
      total: "Ukupno",
      digital: "Digitalni proizvod",
      code: "Kod",
      copy: "Kopiraj",
      copied: "Kopirano!",
      url: "Otvori URL",
    },
    commissions: {
      empty: "Nema narudžbi ilustracija",
      request: "Naruči ilustraciju",
      detail: "Detalji narudžbe",
      budget: "Proračun",
      yen: "JPY",
      noBudget: "Nije određeno",
      requestedAt: "Datum narudžbe",
    },
    profile: {
      email: "E-pošta",
      displayId: "ID korisnika",
      displayName: "Prikazano ime",
      lastName: "Prezime",
      firstName: "Ime",
      postalCode: "Poštanski broj",
      prefecture: "Prefektura",
      city: "Grad / mjesto",
      address1: "Adresa, redak 1",
      address2: "Adresa, redak 2",
      country: "Država",
      edit: "Uredi",
      save: "Spremi",
      saving: "Spremanje...",
      cancel: "Otkaži",
      search: "Traži",
      optional: "neobavezno",
      logout: "Odjava",
      loggingOut: "Odjava u tijeku...",
      address2Note: "neobavezno",
      userIdNote: "Korisničko ime (bez @)",
    },
  },
  sl: {
    title: "Moj račun",
    backToShop: "Nazaj v trgovino",
    loading: "Nalaganje...",
    tabs: {
      orders: "Zgodovina naročil",
      commissions: "Ilustracije po naročilu",
      profile: "Profil",
    },
    orders: {
      empty: "Ni zgodovine naročil",
      goShop: "Prebrskaj trgovino",
      items: "Izdelki",
      total: "Skupaj",
      digital: "Digitalni izdelek",
      code: "Koda",
      copy: "Kopiraj",
      copied: "Kopirano!",
      url: "Odpri URL",
    },
    commissions: {
      empty: "Ni naročil ilustracij",
      request: "Naroči ilustracijo",
      detail: "Podrobnosti naročila",
      budget: "Proračun",
      yen: "JPY",
      noBudget: "Ni določeno",
      requestedAt: "Datum naročila",
    },
    profile: {
      email: "E-pošta",
      displayId: "ID uporabnika",
      displayName: "Prikazano ime",
      lastName: "Priimek",
      firstName: "Ime",
      postalCode: "Poštna številka",
      prefecture: "Prefektura",
      city: "Mesto / kraj",
      address1: "Naslov, vrstica 1",
      address2: "Naslov, vrstica 2",
      country: "Država",
      edit: "Uredi",
      save: "Shrani",
      saving: "Shranjevanje...",
      cancel: "Prekliči",
      search: "Išči",
      optional: "neobvezno",
      logout: "Odjava",
      loggingOut: "Odjava v teku...",
      address2Note: "neobvezno",
      userIdNote: "Uporabniško ime (brez @)",
    },
  },
  lt: {
    title: "Mano paskyra",
    backToShop: "Atgal į parduotuvę",
    loading: "Įkeliama...",
    tabs: {
      orders: "Užsakymų istorija",
      commissions: "Iliustracijos pagal užsakymą",
      profile: "Profilis",
    },
    orders: {
      empty: "Užsakymų istorijos nėra",
      goShop: "Naršyti parduotuvę",
      items: "Prekės",
      total: "Iš viso",
      digital: "Skaitmeninė prekė",
      code: "Kodas",
      copy: "Kopijuoti",
      copied: "Nukopijuota!",
      url: "Atidaryti URL",
    },
    commissions: {
      empty: "Iliustracijų užsakymų nėra",
      request: "Užsakyti iliustraciją",
      detail: "Užsakymo detalės",
      budget: "Biudžetas",
      yen: "JPY",
      noBudget: "Nenurodyta",
      requestedAt: "Užsakymo data",
    },
    profile: {
      email: "El. paštas",
      displayId: "Vartotojo ID",
      displayName: "Rodomas vardas",
      lastName: "Pavardė",
      firstName: "Vardas",
      postalCode: "Pašto kodas",
      prefecture: "Prefektūra",
      city: "Miestas / vietovė",
      address1: "Adresas, 1 eilutė",
      address2: "Adresas, 2 eilutė",
      country: "Šalis",
      edit: "Redaguoti",
      save: "Išsaugoti",
      saving: "Saugoma...",
      cancel: "Atšaukti",
      search: "Ieškoti",
      optional: "neprivaloma",
      logout: "Atsijungti",
      loggingOut: "Atsijungiama...",
      address2Note: "neprivaloma",
      userIdNote: "Vartotojo vardas (be @)",
    },
  },
  lv: {
    title: "Mans konts",
    backToShop: "Atpakaļ uz veikalu",
    loading: "Tiek ielādēts...",
    tabs: {
      orders: "Pasūtījumu vēsture",
      commissions: "Pasūtījuma ilustrācijas",
      profile: "Profils",
    },
    orders: {
      empty: "Nav pasūtījumu vēstures",
      goShop: "Pārlūkot veikalu",
      items: "Preces",
      total: "Kopā",
      digital: "Digitālā prece",
      code: "Kods",
      copy: "Kopēt",
      copied: "Nokopēts!",
      url: "Atvērt URL",
    },
    commissions: {
      empty: "Nav ilustrāciju pasūtījumu",
      request: "Pasūtīt ilustrāciju",
      detail: "Pasūtījuma detaļas",
      budget: "Budžets",
      yen: "JPY",
      noBudget: "Nav norādīts",
      requestedAt: "Pasūtījuma datums",
    },
    profile: {
      email: "E-pasts",
      displayId: "Lietotāja ID",
      displayName: "Parādāmais vārds",
      lastName: "Uzvārds",
      firstName: "Vārds",
      postalCode: "Pasta indekss",
      prefecture: "Prefektūra",
      city: "Pilsēta / apdzīvotā vieta",
      address1: "Adrese, 1. rinda",
      address2: "Adrese, 2. rinda",
      country: "Valsts",
      edit: "Rediģēt",
      save: "Saglabāt",
      saving: "Tiek saglabāts...",
      cancel: "Atcelt",
      search: "Meklēt",
      optional: "nav obligāti",
      logout: "Izrakstīties",
      loggingOut: "Notiek izrakstīšanās...",
      address2Note: "nav obligāti",
      userIdNote: "Lietotājvārds (bez @)",
    },
  },
};

const countries = ["Japan","United States","United Kingdom","Australia","Canada","France","Germany","Italy","Spain","Netherlands","Belgium","Singapore","China","South Korea","Taiwan","Hong Kong","Other"];

export default function MyPage() {
  const router = useRouter();
  const { language: lang, localize} = useLanguage();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [commissions, setCommissions] = useState<any[]>([]);
  const [activateCodes, setActivateCodes] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"orders" | "commissions" | "profile">("orders");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [editForm, setEditForm] = useState({
    display_id: "", display_name: "",
    last_name: "", first_name: "",
    postal_code: "", prefecture: "", city: "",
    address_line1: "", address_line2: "", country: "Japan",
  });
  const [postalLoading, setPostalLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!supabase) { router.push(localize("/shop/auth/login")); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push(localize("/shop/auth/login")); return; }
      setUser(user);
      const [{ data: prof }, { data: ords }, { data: comms }, { data: codes }] = await Promise.all([
        supabase.from("user_profiles").select("*").eq("id", user.id).single(),
        supabase.from("orders").select("*, order_items(*, products(name_ja, name_en, type, image_url, digital_contents(delivery_type, content)))").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("commissions").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("activate_codes").select("product_id, code").eq("used_by", user.id).order("used_at", { ascending: false }),
      ]);
      if (prof) {
        setProfile(prof);
        setEditForm({
          display_id: prof.display_id || "",
          display_name: prof.display_name || "",
          last_name: prof.last_name || "",
          first_name: prof.first_name || "",
          postal_code: prof.postal_code || "",
          prefecture: prof.prefecture || "",
          city: prof.city || "",
          address_line1: prof.address_line1 || "",
          address_line2: prof.address_line2 || "",
          country: prof.country || "Japan",
        });
      }
      if (ords) setOrders(ords);
      if (comms) setCommissions(comms);
      if (codes) {
        setActivateCodes(codes.reduce((acc: Record<string, string[]>, code: any) => {
          acc[code.product_id] = [...(acc[code.product_id] || []), code.code];
          return acc;
        }, {}));
      }
      setLoading(false);
    };
    load();
  }, []);

  const c = t[lang];

  const fetchAddress = async () => {
    if (editForm.postal_code.length < 7) return;
    setPostalLoading(true);
    try {
      const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${editForm.postal_code}`);
      const data = await res.json();
      if (data.results?.[0]) {
        setEditForm(f => ({ ...f, prefecture: data.results[0].address1, city: data.results[0].address2 + data.results[0].address3 }));
      }
    } catch {}
    setPostalLoading(false);
  };

  const handleSave = async () => {
    if (!supabase || !user) return;
    setSaving(true);
    setEditError("");
    const { error } = await supabase.from("user_profiles").update(editForm).eq("id", user.id);
    if (error) { setEditError(error.message); setSaving(false); }
    else { setProfile({ ...profile, ...editForm }); setEditing(false); setSaving(false); }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    setLoggingOut(true);
    await supabase.auth.signOut();
    router.push(localize("/shop"));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const LangToggle = () => <LanguageSwitcher />;

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black" />
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link href={localize("/shop")} className="text-sm text-gray-400 hover:text-black transition-colors block mb-2">{c.backToShop}</Link>
          <h1 className="text-3xl font-black tracking-tight rtl:tracking-normaler">{c.title}</h1>
        </div>
        <LangToggle />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 bg-gray-100 rounded-xl p-1">
        {(["orders", "commissions", "profile"] as const).map((tabKey) => (
          <button key={tabKey} onClick={() => setTab(tabKey)}
            className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest rtl:tracking-normal transition-all ${tab === tabKey ? "bg-white shadow-sm text-black" : "text-gray-400 hover:text-gray-600"}`}>
            {c.tabs[tabKey]}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {tab === "orders" && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 text-sm mb-4">{c.orders.empty}</p>
              <Link href={localize("/shop")} className="inline-block bg-black text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors">{c.orders.goShop}</Link>
            </div>
          ) : orders.map((order) => (
            <div key={order.id} className="border border-black/10 rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-400 font-bold">{new Date(order.created_at).toLocaleDateString(lang === "ja" ? "ja-JP" : lang === "zh" ? "zh-CN" : lang === "es" ? "es-ES" : lang === "fr" ? "fr-FR" : lang === "de" ? "de-DE" : lang === "it" ? "it-IT" : lang === "pt" ? "pt-BR" : lang === "nl" ? "nl-NL" : lang === "ko" ? "ko-KR" : lang === "ar" ? "ar-EG" : lang === "hu" ? "hu-HU" : lang === "ro" ? "ro-RO" : lang === "sk" ? "sk-SK" : lang === "bg" ? "bg-BG" : lang === "hr" ? "hr-HR" : lang === "sl" ? "sl-SI" : lang === "lt" ? "lt-LT" : lang === "lv" ? "lv-LV" : lang === "no" ? "nb-NO" : lang === "fi" ? "fi-FI" : lang === "da" ? "da-DK" : lang === "sv" ? "sv-SE" : lang === "pl" ? "pl-PL" : lang === "tr" ? "tr-TR" : lang === "ru" ? "ru-RU" : "en-US")}</p>
                  <p className="text-xs text-gray-300 font-mono mt-0.5">{order.id.slice(0, 8)}...</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                  {STATUS_LABELS[order.status]?.[lang] || order.status}
                </span>
              </div>
              <div className="space-y-3 mb-4">
                {order.order_items?.map((item: any) => {
                  const name = (lang === "ja" || lang === "zh") ? (item.products?.name_ja || item.products?.name_en) : (item.products?.name_en || item.products?.name_ja);
                  const isDigital = item.products?.type === "digital";
                  const codes = activateCodes[item.product_id] || [];
                  const dlContent = item.products?.digital_contents?.[0];
                  return (
                    <div key={item.id} className="flex items-start gap-3">
                      {item.products?.image_url && (
                        <img src={item.products.image_url} alt={name} className="w-12 h-12 rounded-lg object-cover bg-gray-100" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">{name}</p>
                        <p className="text-xs text-gray-400">x{item.quantity} &nbsp; &yen;{(item.price_at_purchase * item.quantity).toLocaleString()}</p>
                        {isDigital && order.status === "paid" && (
                          <div className="mt-2 space-y-1">
                            {codes.length > 0 && codes.map((code, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <span className="text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-gray-400">{c.orders.code}</span>
                                <code className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono">{code}</code>
                                <button onClick={() => copyToClipboard(code, `${item.id}-${i}`)}
                                  className="text-[10px] font-bold text-gray-400 hover:text-black transition-colors">
                                  {copiedId === `${item.id}-${i}` ? c.orders.copied : c.orders.copy}
                                </button>
                              </div>
                            ))}
                            {dlContent?.delivery_type === "url" && dlContent.content && (
                              <a href={dlContent.content} target="_blank" rel="noopener noreferrer"
                                className="inline-block text-[10px] font-black uppercase tracking-widest rtl:tracking-normal text-blue-600 hover:underline">
                                {c.orders.url} &rarr;
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="pt-3 border-t border-black/5 flex justify-end">
                <p className="text-sm font-black">{c.orders.total}: &yen;{order.total_amount?.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Commissions Tab */}
      {tab === "commissions" && (
        <div className="space-y-6">
          <Link href={localize("/shop/commission")} className="inline-flex items-center gap-2 text-sm font-bold hover:underline">
            {c.commissions.request} &rarr;
          </Link>
          {commissions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-sm">{c.commissions.empty}</p>
            </div>
          ) : commissions.map((comm) => (
            <div key={comm.id} className="border border-black/10 rounded-2xl p-6">
              <div className="flex items-start justify-between mb-3">
                <p className="text-xs text-gray-400 font-bold">{new Date(comm.created_at).toLocaleDateString(lang === "ja" ? "ja-JP" : lang === "zh" ? "zh-CN" : lang === "es" ? "es-ES" : lang === "fr" ? "fr-FR" : lang === "de" ? "de-DE" : lang === "it" ? "it-IT" : lang === "pt" ? "pt-BR" : lang === "nl" ? "nl-NL" : lang === "ko" ? "ko-KR" : lang === "ar" ? "ar-EG" : lang === "hu" ? "hu-HU" : lang === "ro" ? "ro-RO" : lang === "sk" ? "sk-SK" : lang === "bg" ? "bg-BG" : lang === "hr" ? "hr-HR" : lang === "sl" ? "sl-SI" : lang === "lt" ? "lt-LT" : lang === "lv" ? "lv-LV" : lang === "no" ? "nb-NO" : lang === "fi" ? "fi-FI" : lang === "da" ? "da-DK" : lang === "sv" ? "sv-SE" : lang === "pl" ? "pl-PL" : lang === "tr" ? "tr-TR" : lang === "ru" ? "ru-RU" : "en-US")}</p>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_COLORS[comm.status] || "bg-gray-100 text-gray-600"}`}>
                  {STATUS_LABELS[comm.status]?.[lang] || comm.status}
                </span>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-1">{c.commissions.detail}</p>
              <p className="text-sm text-gray-700 mb-3 whitespace-pre-wrap">{comm.detail}</p>
              {comm.budget && (
                <p className="text-xs text-gray-400">
                  {c.commissions.budget}: &yen;{comm.budget.toLocaleString()} {c.commissions.yen}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Profile Tab */}
      {tab === "profile" && (
        <div className="space-y-6">
          {/* Email */}
          <div className="border border-black/10 rounded-2xl p-6">
            <p className="text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.email}</p>
            <p className="text-sm font-bold">{user?.email}</p>
          </div>

          {/* Profile info */}
          <div className="border border-black/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400">
                {c.tabs.profile}
              </h2>
              {!editing && (
                <button onClick={() => setEditing(true)}
                  className="text-xs font-black uppercase tracking-widest rtl:tracking-normal border border-black/20 rounded-full px-3 py-1 hover:bg-black hover:text-white transition-all">
                  {c.profile.edit}
                </button>
              )}
            </div>

            {editing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.lastName}</label>
                    <input value={editForm.last_name} onChange={e => setEditForm(f => ({ ...f, last_name: e.target.value }))}
                      className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.firstName}</label>
                    <input value={editForm.first_name} onChange={e => setEditForm(f => ({ ...f, first_name: e.target.value }))}
                      className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.displayId}</label>
                  <div className="flex items-center border border-black/20 rounded-xl overflow-hidden focus-within:border-black">
                    <span className="px-3 text-gray-400 text-sm">@</span>
                    <input value={editForm.display_id} onChange={e => setEditForm(f => ({ ...f, display_id: e.target.value.replace(/[^a-zA-Z0-9_]/g, "") }))}
                      className="flex-1 px-2 py-3 text-sm focus:outline-none" placeholder="rt18fan" />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{c.profile.userIdNote}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.displayName} <span className="normal-case font-normal">({c.profile.optional})</span></label>
                  <input value={editForm.display_name} onChange={e => setEditForm(f => ({ ...f, display_name: e.target.value }))}
                    className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.postalCode}</label>
                  <div className="flex gap-2">
                    <input value={editForm.postal_code} onChange={e => setEditForm(f => ({ ...f, postal_code: e.target.value.replace(/[^0-9]/g, "").slice(0, 7) }))}
                      className="flex-1 border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" maxLength={7} placeholder="1234567" />
                    <button onClick={fetchAddress} disabled={editForm.postal_code.length < 7 || postalLoading}
                      className="px-4 py-3 bg-black text-white rounded-xl text-xs font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
                      {postalLoading ? "..." : c.profile.search}
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.prefecture}</label>
                    <input value={editForm.prefecture} onChange={e => setEditForm(f => ({ ...f, prefecture: e.target.value }))}
                      className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.city}</label>
                    <input value={editForm.city} onChange={e => setEditForm(f => ({ ...f, city: e.target.value }))}
                      className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.address1}</label>
                  <input value={editForm.address_line1} onChange={e => setEditForm(f => ({ ...f, address_line1: e.target.value }))}
                    className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.address2} <span className="normal-case font-normal">({c.profile.address2Note})</span></label>
                  <input value={editForm.address_line2} onChange={e => setEditForm(f => ({ ...f, address_line2: e.target.value }))}
                    className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.profile.country}</label>
                  <select value={editForm.country} onChange={e => setEditForm(f => ({ ...f, country: e.target.value }))}
                    className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black bg-white">
                    {countries.map(co => <option key={co} value={co}>{co}</option>)}
                  </select>
                </div>
                {editError && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{editError}</div>}
                <div className="flex gap-3 pt-2">
                  <button onClick={() => { setEditing(false); setEditError(""); }}
                    className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold hover:border-black transition-colors">
                    {c.profile.cancel}
                  </button>
                  <button onClick={handleSave} disabled={saving}
                    className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
                    {saving ? c.profile.saving : c.profile.save}
                  </button>
                </div>
              </div>
            ) : (
              <dl className="space-y-4">
                {[
                  [c.profile.displayId, profile?.display_id ? `@${profile.display_id}` : "—"],
                  [c.profile.displayName, profile?.display_name || "—"],
                  [c.profile.lastName, profile?.last_name || "—"],
                  [c.profile.firstName, profile?.first_name || "—"],
                  [c.profile.postalCode, profile?.postal_code || "—"],
                  [c.profile.prefecture, profile?.prefecture || "—"],
                  [c.profile.city, profile?.city || "—"],
                  [c.profile.address1, profile?.address_line1 || "—"],
                  [c.profile.address2, profile?.address_line2 || "—"],
                  [c.profile.country, profile?.country || "—"],
                ].map(([label, value]) => (
                  <div key={label} className="flex gap-4">
                    <dt className="text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-400 w-28 shrink-0 pt-0.5">{label}</dt>
                    <dd className="text-sm font-medium text-gray-700 break-all">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Logout */}
          <div className="pt-2">
            <button onClick={handleLogout} disabled={loggingOut}
              className="w-full border border-red-200 text-red-500 rounded-xl py-3 text-sm font-bold hover:bs-red-50 transition-colors disabled:opacity-50">
              {loggingOut ? c.profile.loggingOut : c.profile.logout}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
