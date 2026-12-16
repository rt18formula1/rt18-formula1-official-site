/**
 * Single source of truth for supported languages, in menu order.
 * Adding a language here (plus its prefix/tag/locale/native name below and
 * its routes) automatically adds it to the language dropdown menu.
 */
export const LANGUAGES = [
  "ja", "en", "zh", "es", "fr", "de", "it", "pt", "nl", "ko", "ar", "ru",
  "tr", "pl", "sv", "da", "fi", "no", "hu", "ro", "sk", "bg", "hr", "sl",
  "lt", "lv",
] as const;

export type Language = (typeof LANGUAGES)[number];

export function isLanguage(value: string | null | undefined): value is Language {
  return value != null && (LANGUAGES as readonly string[]).includes(value);
}

/** Native name of each language, as shown in the language dropdown. */
export const LANGUAGE_NATIVE_NAME: Record<Language, string> = {
  ja: "日本語",
  en: "English",
  zh: "简体中文",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  it: "Italiano",
  pt: "Português",
  nl: "Nederlands",
  ko: "한국어",
  ar: "العربية",
  ru: "Русский",
  tr: "Türkçe",
  pl: "Polski",
  sv: "Svenska",
  da: "Dansk",
  fi: "Suomi",
  no: "Norsk",
  hu: "Magyar",
  ro: "Română",
  sk: "Slovenčina",
  bg: "Български",
  hr: "Hrvatski",
  sl: "Slovenščina",
  lt: "Lietuvių",
  lv: "Latviešu",
};

/** The word for "Language" in each language, used as the dropdown label. */
export const LANGUAGE_MENU_LABEL: Record<Language, string> = {
  ja: "言語",
  en: "Language",
  zh: "语言",
  es: "Idioma",
  fr: "Langue",
  de: "Sprache",
  it: "Lingua",
  pt: "Idioma",
  nl: "Taal",
  ko: "언어",
  ar: "اللغة",
  ru: "Язык",
  tr: "Dil",
  pl: "Język",
  sv: "Språk",
  da: "Sprog",
  fi: "Kieli",
  no: "Språk",
  hu: "Nyelv",
  ro: "Limbă",
  sk: "Jazyk",
  bg: "Език",
  hr: "Jezik",
  sl: "Jezik",
  lt: "Kalba",
  lv: "Valoda",
};

/**
 * First supported language matching the browser's preferred languages
 * (e.g. navigator.languages), or null when none match.
 */
export function detectLanguage(
  candidates: readonly string[] | null | undefined
): Language | null {
  if (!candidates) return null;
  for (const candidate of candidates) {
    const primary = candidate.toLowerCase().split("-")[0];
    // Norwegian Bokmål / Nynorsk map to the generic Norwegian pages.
    const normalized = primary === "nb" || primary === "nn" ? "no" : primary;
    if (isLanguage(normalized)) return normalized;
  }
  return null;
}

/** URL prefix per language (Japanese is the default, unprefixed). */
export const LANGUAGE_PREFIX: Record<Language, string> = {
  ja: "",
  en: "/en",
  zh: "/zh",
  es: "/es",
  fr: "/fr",
  de: "/de",
  it: "/it",
  pt: "/pt",
  nl: "/nl",
  ko: "/ko",
  ar: "/ar",
  ru: "/ru",
  tr: "/tr",
  pl: "/pl",
  sv: "/sv",
  da: "/da",
  fi: "/fi",
  no: "/no",
  hu: "/hu",
  ro: "/ro",
  sk: "/sk",
  bg: "/bg",
  hr: "/hr",
  sl: "/sl", lt: "/lt", lv: "/lv",
};

/** BCP 47 tag used for <html lang>, hreflang and Intl locales. */
export const LANGUAGE_TAG: Record<Language, string> = {
  ja: "ja",
  en: "en",
  zh: "zh-CN",
  es: "es",
  fr: "fr",
  de: "de",
  it: "it",
  pt: "pt",
  nl: "nl",
  ko: "ko",
  ar: "ar",
  ru: "ru",
  tr: "tr",
  pl: "pl",
  sv: "sv",
  da: "da",
  fi: "fi",
  no: "no",
  hu: "hu",
  ro: "ro",
  sk: "sk",
  bg: "bg",
  hr: "hr",
  sl: "sl", lt: "lt", lv: "lv",
};

/** Open Graph locale per language. */
export const LANGUAGE_OG_LOCALE: Record<Language, string> = {
  ja: "ja_JP",
  en: "en_US",
  zh: "zh_CN",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  pt: "pt_BR",
  nl: "nl_NL",
  ko: "ko_KR",
  ar: "ar_AR",
  ru: "ru_RU",
  tr: "tr_TR",
  pl: "pl_PL",
  sv: "sv_SE",
  da: "da_DK",
  fi: "fi_FI",
  no: "nb_NO",
  hu: "hu_HU",
  ro: "ro_RO",
  sk: "sk_SK",
  bg: "bg_BG",
  hr: "hr_HR",
  sl: "sl_SI", lt: "lt_LT", lv: "lv_LV",
};

export const translations = {
  ja: {
    navHome: "ホーム",
    navProfile: "プロフィール",
    navNews: "ニュース",
    navPortfolio: "ポートフォリオ",
    navRequest: "リクエスト",
    navContact: "コンタクト",
    navCalendar: "カレンダー",
    languageToggle: "English",
    admin: "Admin",
    newsMore: "→もっと見る",
    portfolioMore: "→もっと見る",
    newsSection: "News",
    portfolioSection: "Portfolio",
    profileHeading: "Profile",
    requestHeading: "リクエスト",
    requestText: "イラストのリクエストやご依頼はこちらからお願いします。",
    requestBtn: "リクエスト",
    contactHeading: "コンタクト",
    contactText: "ご質問やお問い合わせはこちらからお願いします。",
    contactBtn: "お問い合わせ",
    readMore: "続きを読む →",
    calendarSection: "Calendar",

  },
  en: {
    navHome: "Home",
    navProfile: "Profile",
    navNews: "News",
    navPortfolio: "Portfolio",
    navRequest: "Request",
    navContact: "Contact",
    navCalendar: "Calendar",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ More",
    portfolioMore: "→ More",
    newsSection: "News",
    portfolioSection: "Portfolio",
    profileHeading: "Profile",
    requestHeading: "Request",
    requestText: "Please send your illustration requests and commissions from here.",
    requestBtn: "Request",
    contactHeading: "Contact",
    contactText: "Please send your questions and inquiries from here.",
    contactBtn: "Contact",
    readMore: "Read more →",
    calendarSection: "Calendar",

  },
  zh: {
    navHome: "首页",
    navProfile: "个人简介",
    navNews: "新闻",
    navPortfolio: "作品集",
    navRequest: "约稿",
    navContact: "联系",
    navCalendar: "日历",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ 查看更多",
    portfolioMore: "→ 查看更多",
    newsSection: "新闻",
    portfolioSection: "作品集",
    profileHeading: "个人简介",
    requestHeading: "约稿",
    requestText: "插画约稿与委托请从这里提交。",
    requestBtn: "约稿",
    contactHeading: "联系我们",
    contactText: "如有疑问或咨询，请从这里与我们联系。",
    contactBtn: "联系我们",
    readMore: "继续阅读 →",
    calendarSection: "日历",

  },
  es: {
    navHome: "Inicio",
    navProfile: "Perfil",
    navNews: "Noticias",
    navPortfolio: "Portafolio",
    navRequest: "Encargos",
    navContact: "Contacto",
    navCalendar: "Calendario",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Ver más",
    portfolioMore: "→ Ver más",
    newsSection: "Noticias",
    portfolioSection: "Portafolio",
    profileHeading: "Perfil",
    requestHeading: "Encargos",
    requestText: "Envía tus encargos y solicitudes de ilustraciones desde aquí.",
    requestBtn: "Encargar",
    contactHeading: "Contacto",
    contactText: "Envía tus preguntas y consultas desde aquí.",
    contactBtn: "Contacto",
    readMore: "Leer más →",
    calendarSection: "Calendario",

  },
  fr: {
    navHome: "Accueil",
    navProfile: "Profil",
    navNews: "Actualités",
    navPortfolio: "Portfolio",
    navRequest: "Commandes",
    navContact: "Contact",
    navCalendar: "Calendrier",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Voir plus",
    portfolioMore: "→ Voir plus",
    newsSection: "Actualités",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Commandes d’illustrations",
    requestText: "Envoyez vos commandes et demandes d’illustrations depuis cette page.",
    requestBtn: "Commander",
    contactHeading: "Contact",
    contactText: "Envoyez vos questions et demandes depuis cette page.",
    contactBtn: "Contact",
    readMore: "Lire la suite →",
    calendarSection: "Calendrier",

  },
  de: {
    navHome: "Startseite",
    navProfile: "Profil",
    navNews: "News",
    navPortfolio: "Portfolio",
    navRequest: "Aufträge",
    navContact: "Kontakt",
    navCalendar: "Kalender",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Mehr ansehen",
    portfolioMore: "→ Mehr ansehen",
    newsSection: "News",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Illustrationsaufträge",
    requestText: "Senden Sie Ihre Illustrationsaufträge und Anfragen über diese Seite.",
    requestBtn: "Beauftragen",
    contactHeading: "Kontakt",
    contactText: "Senden Sie Ihre Fragen und Anfragen über diese Seite.",
    contactBtn: "Kontakt",
    readMore: "Weiterlesen →",
    calendarSection: "Kalender",

  },
  it: {
    navHome: "Home",
    navProfile: "Profilo",
    navNews: "Notizie",
    navPortfolio: "Portfolio",
    navRequest: "Commissioni",
    navContact: "Contatti",
    navCalendar: "Calendario",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Vedi altro",
    portfolioMore: "→ Vedi altro",
    newsSection: "Notizie",
    portfolioSection: "Portfolio",
    profileHeading: "Profilo",
    requestHeading: "Illustrazioni su commissione",
    requestText: "Invia le tue commissioni e richieste di illustrazioni da questa pagina.",
    requestBtn: "Commissiona",
    contactHeading: "Contatti",
    contactText: "Invia le tue domande e richieste da questa pagina.",
    contactBtn: "Contatti",
    readMore: "Continua a leggere →",
    calendarSection: "Calendario",

  },
  pt: {
    navHome: "Início",
    navProfile: "Perfil",
    navNews: "Notícias",
    navPortfolio: "Portfólio",
    navRequest: "Encomendas",
    navContact: "Contato",
    navCalendar: "Calendário",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Ver mais",
    portfolioMore: "→ Ver mais",
    newsSection: "Notícias",
    portfolioSection: "Portfólio",
    profileHeading: "Perfil",
    requestHeading: "Ilustrações sob encomenda",
    requestText: "Envie suas encomendas e solicitações de ilustrações por esta página.",
    requestBtn: "Encomendar",
    contactHeading: "Contato",
    contactText: "Envie suas dúvidas e solicitações por esta página.",
    contactBtn: "Contato",
    readMore: "Continuar lendo →",
    calendarSection: "Calendário",

  },
  nl: {
    navHome: "Home",
    navProfile: "Profiel",
    navNews: "Nieuws",
    navPortfolio: "Portfolio",
    navRequest: "Bestellingen",
    navContact: "Contact",
    navCalendar: "Kalender",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Meer bekijken",
    portfolioMore: "→ Meer bekijken",
    newsSection: "Nieuws",
    portfolioSection: "Portfolio",
    profileHeading: "Profiel",
    requestHeading: "Illustraties op bestelling",
    requestText: "Stuur je bestellingen en illustratieaanvragen via deze pagina.",
    requestBtn: "Bestellen",
    contactHeading: "Contact",
    contactText: "Stuur je vragen en verzoeken via deze pagina.",
    contactBtn: "Contact",
    readMore: "Verder lezen →",
    calendarSection: "Kalender",

  },
  ko: {
    navHome: "홈",
    navProfile: "프로필",
    navNews: "뉴스",
    navPortfolio: "포트폴리오",
    navRequest: "의뢰",
    navContact: "문의",
    navCalendar: "캘린더",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ 더 보기",
    portfolioMore: "→ 더 보기",
    newsSection: "뉴스",
    portfolioSection: "포트폴리오",
    profileHeading: "프로필",
    requestHeading: "일러스트 의뢰",
    requestText: "일러스트 의뢰와 커미션은 이곳에서 신청해 주세요.",
    requestBtn: "의뢰하기",
    contactHeading: "문의",
    contactText: "질문과 문의는 이곳에서 보내 주세요.",
    contactBtn: "문의하기",
    readMore: "계속 읽기 →",
    calendarSection: "캘린더",

  },
  ar: {
    navHome: "الرئيسية",
    navProfile: "الملف الشخصي",
    navNews: "الأخبار",
    navPortfolio: "معرض الأعمال",
    navRequest: "الطلبات",
    navContact: "اتصل بنا",
    navCalendar: "التقويم",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "← عرض المزيد",
    portfolioMore: "← عرض المزيد",
    newsSection: "الأخبار",
    portfolioSection: "معرض الأعمال",
    profileHeading: "الملف الشخصي",
    requestHeading: "طلب رسمة",
    requestText: "يرجى تقديم طلبات الرسومات والتكليفات من هنا.",
    requestBtn: "اطلب الآن",
    contactHeading: "اتصل بنا",
    contactText: "يرجى إرسال أسئلتك واستفساراتك من هنا.",
    contactBtn: "اتصل بنا",
    readMore: "متابعة القراءة ←",
    calendarSection: "التقويم",

  },
  ru: {
    navHome: "Главная",
    navProfile: "Профиль",
    navNews: "Новости",
    navPortfolio: "Портфолио",
    navRequest: "Заказ",
    navContact: "Контакты",
    navCalendar: "Календарь",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Ещё",
    portfolioMore: "→ Ещё",
    newsSection: "Новости",
    portfolioSection: "Портфолио",
    profileHeading: "Профиль",
    requestHeading: "Заказ",
    requestText: "Отправляйте заказы и запросы на иллюстрации здесь.",
    requestBtn: "Заказ",
    contactHeading: "Контакты",
    contactText: "Отправляйте свои вопросы и обращения здесь.",
    contactBtn: "Контакты",
    readMore: "Читать далее →",
    calendarSection: "Календарь",

  },
  pl: {
    navHome: "Strona główna",
    navProfile: "Profil",
    navNews: "Aktualności",
    navPortfolio: "Portfolio",
    navRequest: "Zamówienie",
    navContact: "Kontakt",
    navCalendar: "Kalendarz",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Zobacz więcej",
    portfolioMore: "→ Zobacz więcej",
    newsSection: "Aktualności",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Ilustracje na zamówienie",
    requestText: "Zamówienia i prośby o ilustracje wysyłaj tutaj.",
    requestBtn: "Zamów",
    contactHeading: "Kontakt",
    contactText: "Pytania i wiadomości wysyłaj tutaj.",
    contactBtn: "Kontakt",
    readMore: "Czytaj dalej →",
    calendarSection: "Kalendarz",

  },
  sv: {
    navHome: "Startsida",
    navProfile: "Profil",
    navNews: "Nyheter",
    navPortfolio: "Portfolio",
    navRequest: "Beställning",
    navContact: "Kontakt",
    navCalendar: "Kalender",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Visa mer",
    portfolioMore: "→ Visa mer",
    newsSection: "Nyheter",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Illustrationer på beställning",
    requestText: "Skicka dina illustrationsbeställningar och förfrågningar här.",
    requestBtn: "Beställ",
    contactHeading: "Kontakt",
    contactText: "Skicka dina frågor och förfrågningar här.",
    contactBtn: "Kontakt",
    readMore: "Läs mer →",
    calendarSection: "Kalender",

  },
  da: {
    navHome: "Forside",
    navProfile: "Profil",
    navNews: "Nyheder",
    navPortfolio: "Portfolio",
    navRequest: "Bestilling",
    navContact: "Kontakt",
    navCalendar: "Kalender",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Vis mere",
    portfolioMore: "→ Vis mere",
    newsSection: "Nyheder",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Illustrationer på bestilling",
    requestText: "Send dine illustrationsbestillinger og forespørgsler her.",
    requestBtn: "Bestil",
    contactHeading: "Kontakt",
    contactText: "Send dine spørgsmål og forespørgsler her.",
    contactBtn: "Kontakt",
    readMore: "Læs mere →",
    calendarSection: "Kalender",

  },
  fi: {
    navHome: "Etusivu",
    navProfile: "Profiili",
    navNews: "Uutiset",
    navPortfolio: "Portfolio",
    navRequest: "Tilaus",
    navContact: "Yhteystiedot",
    navCalendar: "Kalenteri",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Näytä lisää",
    portfolioMore: "→ Näytä lisää",
    newsSection: "Uutiset",
    portfolioSection: "Portfolio",
    profileHeading: "Profiili",
    requestHeading: "Tilauskuvitukset",
    requestText: "Lähetä kuvitustilauksesi ja tiedustelusi täältä.",
    requestBtn: "Tilaa",
    contactHeading: "Yhteystiedot",
    contactText: "Lähetä kysymyksesi ja tiedustelusi täältä.",
    contactBtn: "Ota yhteyttä",
    readMore: "Lue lisää →",
    calendarSection: "Kalenteri",

  },
  no: {
    navHome: "Forside",
    navProfile: "Profil",
    navNews: "Nyheter",
    navPortfolio: "Portfolio",
    navRequest: "Bestilling",
    navContact: "Kontakt",
    navCalendar: "Kalender",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Vis mer",
    portfolioMore: "→ Vis mer",
    newsSection: "Nyheter",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Illustrasjoner på bestilling",
    requestText: "Send dine illustrasjonsbestillinger og forespørsler her.",
    requestBtn: "Bestill",
    contactHeading: "Kontakt",
    contactText: "Send dine spørsmål og forespørsler her.",
    contactBtn: "Kontakt oss",
    readMore: "Les mer →",
    calendarSection: "Kalender",

  },
  hu: {
    navHome: "Főoldal",
    navProfile: "Profil",
    navNews: "Hírek",
    navPortfolio: "Portfólió",
    navRequest: "Rendelés",
    navContact: "Kapcsolat",
    navCalendar: "Naptár",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Továbbiak",
    portfolioMore: "→ Továbbiak",
    newsSection: "Hírek",
    portfolioSection: "Portfólió",
    profileHeading: "Profil",
    requestHeading: "Illusztrációk rendelésre",
    requestText: "Illusztrációs rendeléseidet és kéréseidet itt küldheted el.",
    requestBtn: "Rendelés",
    contactHeading: "Kapcsolat",
    contactText: "Kérdéseidet és megkereséseidet itt küldheted el.",
    contactBtn: "Kapcsolatfelvétel",
    readMore: "Tovább olvasom →",
    calendarSection: "Naptár",

  },
  ro: {
    navHome: "Acasă",
    navProfile: "Profil",
    navNews: "Știri",
    navPortfolio: "Portofoliu",
    navRequest: "Comandă",
    navContact: "Contact",
    navCalendar: "Calendar",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Vezi mai mult",
    portfolioMore: "→ Vezi mai mult",
    newsSection: "Știri",
    portfolioSection: "Portofoliu",
    profileHeading: "Profil",
    requestHeading: "Ilustrații la comandă",
    requestText: "Trimite cererile și comenzile tale de ilustrații de aici.",
    requestBtn: "Comandă",
    contactHeading: "Contact",
    contactText: "Trimite întrebările și solicitările tale de aici.",
    contactBtn: "Contactează-ne",
    readMore: "Citește mai mult →",
    calendarSection: "Calendar",

  },
  sk: {
    navHome: "Domov",
    navProfile: "Profil",
    navNews: "Novinky",
    navPortfolio: "Portfólio",
    navRequest: "Objednávka",
    navContact: "Kontakt",
    navCalendar: "Kalendár",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Zobraziť viac",
    portfolioMore: "→ Zobraziť viac",
    newsSection: "Novinky",
    portfolioSection: "Portfólio",
    profileHeading: "Profil",
    requestHeading: "Ilustrácie na objednávku",
    requestText: "Žiadosti a objednávky ilustrácií posielaj odtiaľto.",
    requestBtn: "Objednávka",
    contactHeading: "Kontakt",
    contactText: "Otázky a dopyty posielaj odtiaľto.",
    contactBtn: "Kontaktuj nás",
    readMore: "Čítať ďalej →",
    calendarSection: "Kalendár",

  },
  bg: {
    navHome: "Начало",
    navProfile: "Профил",
    navNews: "Новини",
    navPortfolio: "Портфолио",
    navRequest: "Поръчка",
    navContact: "Контакт",
    navCalendar: "Календар",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Виж повече",
    portfolioMore: "→ Виж повече",
    newsSection: "Новини",
    portfolioSection: "Портфолио",
    profileHeading: "Профил",
    requestHeading: "Илюстрации по поръчка",
    requestText: "Заявки и поръчки за илюстрации изпращай оттук.",
    requestBtn: "Поръчка",
    contactHeading: "Контакт",
    contactText: "Въпроси и запитвания изпращай оттук.",
    contactBtn: "Свържи се с нас",
    readMore: "Чети още →",
    calendarSection: "Календар",

  },
  hr: {
    navHome: "Početna",
    navProfile: "Profil",
    navNews: "Vijesti",
    navPortfolio: "Portfelj",
    navRequest: "Narudžba",
    navContact: "Kontakt",
    navCalendar: "Kalendar",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Pogledaj više",
    portfolioMore: "→ Pogledaj više",
    newsSection: "Vijesti",
    portfolioSection: "Portfelj",
    profileHeading: "Profil",
    requestHeading: "Ilustracije po narudžbi",
    requestText: "Zahtjeve i narudžbe ilustracija pošalji odavde.",
    requestBtn: "Narudžba",
    contactHeading: "Kontakt",
    contactText: "Pitanja i upite pošalji odavde.",
    contactBtn: "Kontaktiraj nas",
    readMore: "Čitaj više →",
    calendarSection: "Kalendar",

  },
  sl: {
    navHome: "Domov",
    navProfile: "Profil",
    navNews: "Novice",
    navPortfolio: "Portfelj",
    navRequest: "Naročilo",
    navContact: "Kontakt",
    navCalendar: "Koledar",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Oglej si več",
    portfolioMore: "→ Oglej si več",
    newsSection: "Novice",
    portfolioSection: "Portfelj",
    profileHeading: "Profil",
    requestHeading: "Ilustracije po naročilu",
    requestText: "Zahteve in naročila ilustracij pošlji od tukaj.",
    requestBtn: "Naročilo",
    contactHeading: "Kontakt",
    contactText: "Vprašanja in poizvedbe pošlji od tukaj.",
    contactBtn: "Kontaktiraj nas",
    readMore: "Preberi več →",
    calendarSection: "Koledar",

  },
  lt: {
    navHome: "Pradžia",
    navProfile: "Profilis",
    navNews: "Naujienos",
    navPortfolio: "Portfelis",
    navRequest: "Užsakymas",
    navContact: "Kontaktai",
    navCalendar: "Kalendorius",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Žiūrėti daugiau",
    portfolioMore: "→ Žiūrėti daugiau",
    newsSection: "Naujienos",
    portfolioSection: "Portfelis",
    profileHeading: "Profilis",
    requestHeading: "Iliustracijos pagal užsakymą",
    requestText: "Iliustracijų užklausas ir užsakymus siųsk čia.",
    requestBtn: "Užsakymas",
    contactHeading: "Kontaktai",
    contactText: "Klausimus ir užklausas siųsk čia.",
    contactBtn: "Susisiek su mumis",
    readMore: "Skaityti daugiau →",
    calendarSection: "Kalendorius",

  },
  lv: {
    navHome: "Sākums",
    navProfile: "Profils",
    navNews: "Jaunumi",
    navPortfolio: "Portfelis",
    navRequest: "Pasūtījums",
    navContact: "Kontakti",
    navCalendar: "Kalendārs",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Skatīt vairāk",
    portfolioMore: "→ Skatīt vairāk",
    newsSection: "Jaunumi",
    portfolioSection: "Portfelis",
    profileHeading: "Profils",
    requestHeading: "Pasūtījuma ilustrācijas",
    requestText: "Ilustrāciju pieprasījumus un pasūtījumus sūti šeit.",
    requestBtn: "Pasūtījums",
    contactHeading: "Kontakti",
    contactText: "Jautājumus un pieprasījumus sūti šeit.",
    contactBtn: "Sazinies ar mums",
    readMore: "Lasīt vairāk →",
    calendarSection: "Kalendārs",

  },
  tr: {
    navHome: "Ana Sayfa",
    navProfile: "Profil",
    navNews: "Haberler",
    navPortfolio: "Portföy",
    navRequest: "Sipariş",
    navContact: "İletişim",
    navCalendar: "Takvim",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ Daha fazla",
    portfolioMore: "→ Daha fazla",
    newsSection: "Haberler",
    portfolioSection: "Portföy",
    profileHeading: "Profil",
    requestHeading: "Sipariş",
    requestText: "İllüstrasyon siparişlerinizi ve isteklerinizi buradan gönderin.",
    requestBtn: "Sipariş Ver",
    contactHeading: "İletişim",
    contactText: "Sorularınızı ve başvurularınızı buradan gönderin.",
    contactBtn: "İletişim",
    readMore: "Devamını oku →",
    calendarSection: "Takvim",

  },
} as const;

export type TranslationKey = keyof (typeof translations)["ja"];

/** Paths that have dedicated localized versions under /en, /zh, /es, /fr, /de, /it, /pt, /nl, /ko, /ar, /ru, /tr, /pl, /sv, /da, /fi, /no, /hu, /ro, /sk, /bg, /hr, /sl, /lt and /lv. */
const LOCALIZED_EXACT_PATHS = new Set([
  "/",
  "/news",
  "/portfolio",
  "/calendar",
  "/f1-database",
  "/shop",
  "/shop/commission",
  "/shop/inquiry",
  "/shop/cart",
  "/shop/checkout",
  "/shop/checkout/success",
  "/shop/mypage",
  "/shop/auth/login",
  "/shop/auth/register",
  "/cookie-privacy-policy",
]);

const LOCALIZED_DYNAMIC_PATH = /^\/(news|portfolio|albums|backnumber)\/[^/]+$|^\/portfolio\/dev\/[^/]+$/;
const LOCALIZED_SHOP_PRODUCT_PATH = /^\/(shop)\/(?!cart$|checkout$|mypage$|commission$|inquiry$|auth$)[^/]+$/;

/** Language implied by a pathname prefix, or null for unprefixed paths. */
export function languageFromPathname(pathname: string): Language | null {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/zh" || pathname.startsWith("/zh/")) return "zh";
  if (pathname === "/es" || pathname.startsWith("/es/")) return "es";
  if (pathname === "/fr" || pathname.startsWith("/fr/")) return "fr";
  if (pathname === "/de" || pathname.startsWith("/de/")) return "de";
  if (pathname === "/it" || pathname.startsWith("/it/")) return "it";
  if (pathname === "/pt" || pathname.startsWith("/pt/")) return "pt";
  if (pathname === "/nl" || pathname.startsWith("/nl/")) return "nl";
  if (pathname === "/ko" || pathname.startsWith("/ko/")) return "ko";
  if (pathname === "/ar" || pathname.startsWith("/ar/")) return "ar";
  if (pathname === "/ru" || pathname.startsWith("/ru/")) return "ru";
  if (pathname === "/tr" || pathname.startsWith("/tr/")) return "tr";
  if (pathname === "/pl" || pathname.startsWith("/pl/")) return "pl";
  if (pathname === "/sv" || pathname.startsWith("/sv/")) return "sv";
  if (pathname === "/da" || pathname.startsWith("/da/")) return "da";
  if (pathname === "/fi" || pathname.startsWith("/fi/")) return "fi";
  if (pathname === "/no" || pathname.startsWith("/no/")) return "no";
  if (pathname === "/hu" || pathname.startsWith("/hu/")) return "hu";
  if (pathname === "/ro" || pathname.startsWith("/ro/")) return "ro";
  if (pathname === "/sk" || pathname.startsWith("/sk/")) return "sk";
  if (pathname === "/bg" || pathname.startsWith("/bg/")) return "bg";
  if (pathname === "/hr" || pathname.startsWith("/hr/")) return "hr";
  if (pathname === "/sl" || pathname.startsWith("/sl/")) return "sl";
  if (pathname === "/lt" || pathname.startsWith("/lt/")) return "lt";
  if (pathname === "/lv" || pathname.startsWith("/lv/")) return "lv";
  return null;
}

/** Strip a leading /en, /zh, /es, /fr, /de, /it, /pt, /nl, /ko, /ar, /ru, /tr, /pl, /sv, /da, /fi, /no, /hu, /ro, /sk, /bg, /hr, /sl, /lt or /lv prefix, returning the Japanese (default) path. */
export function stripLanguagePrefix(pathname: string): string {
  const language = languageFromPathname(pathname);
  if (!language) return pathname;
  const prefix = LANGUAGE_PREFIX[language];
  return pathname === prefix ? "/" : pathname.slice(prefix.length);
}

export function isEnglishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "en";
}

export function isChinesePath(pathname: string): boolean {
  return languageFromPathname(pathname) === "zh";
}

export function isSpanishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "es";
}

export function isFrenchPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "fr";
}

export function isGermanPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "de";
}

export function isItalianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "it";
}

export function isPortuguesePath(pathname: string): boolean {
  return languageFromPathname(pathname) === "pt";
}

export function isDutchPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "nl";
}

export function isKoreanPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "ko";
}

export function isArabicPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "ar";
}

export function isRussianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "ru";
}

export function isTurkishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "tr";
}

export function isPolishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "pl";
}

export function isSwedishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "sv";
}

export function isDanishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "da";
}

export function isFinnishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "fi";
}

export function isNorwegianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "no";
}

export function isHungarianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "hu";
}

export function isRomanianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "ro";
}

export function isSlovakPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "sk";
}

export function isBulgarianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "bg";
}

export function isCroatianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "hr";
}

export function isSlovenianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "sl";
}

export function isLithuanianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "lt";
}

export function isLatvianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "lv";
}

/** @deprecated Use stripLanguagePrefix. */
export function stripEnglishPrefix(pathname: string): string {
  return stripLanguagePrefix(pathname);
}

export function hasLocalizedVersion(pathname: string): boolean {
  const path = stripLanguagePrefix(pathname);
  return (
    LOCALIZED_EXACT_PATHS.has(path) ||
    LOCALIZED_DYNAMIC_PATH.test(path) ||
    LOCALIZED_SHOP_PRODUCT_PATH.test(path)
  );
}

/** @deprecated Use hasLocalizedVersion. */
export function hasEnglishVersion(pathname: string): boolean {
  return hasLocalizedVersion(pathname);
}

/** Path of a Japanese (default) path in the given language. */
export function pathInLanguage(basePath: string, language: Language): string {
  const prefix = LANGUAGE_PREFIX[language];
  if (!prefix) return basePath;
  return basePath === "/" ? prefix : `${prefix}${basePath}`;
}

/**
 * Localize an internal href for the given language.
 * Hrefs without a localized version, external URLs, mailto: and pure
 * fragment links are returned unchanged.
 */
export function localizedPath(href: string, language: Language): string {
  if (language === "ja") return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const match = href.match(/^([^?#]*)([?#].*)?$/);
  if (!match) return href;
  const path = match[1] || "/";
  const suffix = match[2] ?? "";
  if (languageFromPathname(path)) return href;
  if (!hasLocalizedVersion(path)) return href;
  return pathInLanguage(path, language) + suffix;
}

/** Counterpart URL of the current pathname in the target language, if any. */
export function counterpartPath(pathname: string, target: Language): string | null {
  const base = stripLanguagePrefix(pathname);
  if (!hasLocalizedVersion(base)) return null;
  return pathInLanguage(base, target);
}
