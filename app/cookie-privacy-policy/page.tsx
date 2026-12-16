"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const ja = {
  lang: "ja" as const,
  title: "プライバシーポリシー / Cookie ポリシー",
  updated: "最終更新日：2026年7月17日",
  intro: "rt18_formula1（以下「当サイト」）は、ユーザーのプライバシーを尊重し、個人情報の適切な取扱いに努めます。本ポリシーは当サイトにおける情報の収集・利用・管理方法についてご説明するものです。",
  tocTitle: "目次",
  switchLabel: "English",
  backHome: "← ホームに戻る",
  contact: "お問い合わせ →",
  sections: [
    { id: "s1", title: "1. 収集する情報", body: [
      "当サイトでは、以下の情報を収集することがあります。",
      "● アクセスログ（IPアドレス・ブラウザ種別・閲覧ページ・参照元URL・端末情報）：Google Analytics により匿名化された状態で収集されます。個人を特定する情報は含まれません。",
      "● お問い合わせ・ご依頼フォーム：氏名・メールアドレス・フォームに入力された内容。",
      "● ショップご利用時：配送先氏名・住所・メールアドレス・注文内容。決済情報（クレジットカード番号等）は Stripe により安全に処理され、当サイトのサーバーには保存されません。",
      "● Cookie・ローカルストレージ：言語設定・カート内容・Cookie同意状態などを保存するために使用します。",
    ]},
    { id: "s2", title: "2. 情報の利用目的", body: [
      "収集した情報は以下の目的に限り使用します。",
      "● サービスの提供・改善・パーソナライズ",
      "● お問い合わせ・ご依頼への対応",
      "● 商品の注文処理・配送手配",
      "● サイトアクセス状況の分析とコンテンツ改善",
      "● 法令に基づく義務の履行",
    ]},
    { id: "s3", title: "3. Cookie について", body: [
      "当サイトでは、以下の目的で Cookie およびローカルストレージを使用しています。",
      "● Google Analytics によるアクセス解析（詳細は第4条参照）",
      "● 言語設定（日本語 / 英語 / 簡体字中国語 / スペイン語 / フランス語 / ドイツ語 / イタリア語 / ポルトガル語 / オランダ語 / 韓国語 / アラビア語 / ロシア語 / トルコ語 / ポーランド語 / スウェーデン語）の保持",
      "● ショッピングカート情報の一時保存",
      "● Cookie 同意バナーの表示管理",
      "初回アクセス時に表示される Cookie 同意バナーで「拒否」を選択された場合、解析系の Cookie は設定されません。ブラウザの設定から Cookie を無効にすることもできますが、一部機能が正常に動作しなくなる場合があります。",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "当サイトは Google LLC が提供する Google Analytics を使用しています。Google Analytics は Cookie を使用してアクセスデータを収集しますが、個人を特定する情報は収集しません。",
      "収集されたデータは Google のサーバーに送信・保管され、Google のプライバシーポリシーに従って取り扱われます。",
      "データ収集を拒否するには Google アナリティクス オプトアウト ブラウザ アドオン（https://tools.google.com/dlpage/gaoptout）をご利用ください。",
      "Google プライバシーポリシー：https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. 第三者への情報提供", body: [
      "当サイトは、以下の場合を除き、ユーザーの個人情報を第三者に提供しません。",
      "● ユーザーご本人の同意がある場合",
      "● 法令に基づく開示が必要な場合",
      "● サービス提供に必要な業務委託先（配送業者・Stripe等の決済サービス）への提供。これらの事業者は当サイトの個人情報を目的外に使用することはできません。",
      "現時点で当サイトが利用する主な第三者サービス：",
      "  ・Supabase（DB・認証）／Vercel（ホスティング）／Stripe（決済）／Google Analytics／Google Forms",
    ]},
    { id: "s6", title: "6. セキュリティ", body: [
      "当サイトは個人情報への不正アクセス・級失・破壊・改ざん・漏えいを防ぐため、適切な技術的・組織的なセキュリティ措置を講じています。",
      "・通信はすべて HTTPS（TLS 暗号化）で保護されています。",
      "・認証機能は Supabase Auth により管理されています。",
      "・決済情報は Stripe が処理し、当サイトのデータベースには一切保存されません。",
      "ただし、インターネットを経由した情報送信の完全な安全性を保証することはできません。",
    ]},
    { id: "s7", title: "7. 外部リンク", body: [
      "当サイトには、Instagram・X（Twitter）・YouTube・TikTok・Tumblr・Bluesky・note・Threads・LINE・GitHub・Suzuri など、外部サービスへのリンクが含まれています。",
      "これらのサービスにおける個人情報の取扱いについては、当サイトは責任を負いかねません。各サービスのプライバシーポリシーをご確認ください。",
    ]},
    { id: "s8", title: "8. 未成年者のプライバシー", body: [
      "当サイトは13歳未満の方からの意図的な個人情報収集を行っておりません。13歳未満の方がお問い合わせフォームを通じて個人情報を送信された場合、確認後速やかに削除します。",
    ]},
    { id: "s9", title: "9. ユーザーの権利", body: [
      "当サイトに提供された個人情報について、以下の権利を行使できます。",
      "● 開示・確認の請求",
      "● 訂正・追加・削除の請求",
      "● 利用停止・消去の請求",
      "ご請求はサイト内のお問い合わせフォームよりご連絡ください。本人確認を行ったうえで、法令の範囲内で対応いたします。",
    ]},
    { id: "s10", title: "10. お問い合わせ", body: [
      "本ポリシーに関するご質問・個人情報の開示・訂正・削除のご依頼は、サイト内のお問い合わせフォームよりご連絡ください。",
      "なお、法令下の義務に基づく場合を除き、ご本人確認後に対応いたします。",
    ]},
    { id: "s11", title: "11. ポリシーの変更", body: [
      "本ポリシーは必要に応じて改定することがあります。重要な変更がある場合は本ページ上でお知らせします。",
      "最新のプライバシーポリシーは常に本ページに掃載されます。",
    ]},
  ],
};

const en = {
  lang: "en" as const,
  title: "Privacy Policy & Cookie Policy",
  updated: "Last updated: July 17, 2026",
  intro: 'rt18_formula1 (the "Site") is committed to protecting your privacy. This policy explains how we collect, use, and manage information when you use this Site.',
  tocTitle: "Table of Contents",
  switchLabel: "日本語",
  backHome: "← Back to Home",
  contact: "Contact →",
  sections: [
    { id: "s1", title: "1. Information We Collect", body: [
      "We may collect the following information:",
      "● Access logs (IP address, browser type, pages visited, referrer URL, device info): collected anonymously via Google Analytics.",
      "● Contact / request forms: name, email address, and the content you submit.",
      "● Shop purchases: delivery name, address, email, and order details. Payment info is processed by Stripe and never stored on our servers.",
      "● Cookies & local storage: used to store language preference, cart contents, and cookie-consent state.",
    ]},
    { id: "s2", title: "2. How We Use Your Information", body: [
      "Collected information is used solely for:",
      "● Providing, maintaining, and improving services",
      "● Responding to inquiries and requests",
      "● Processing orders and arranging delivery",
      "● Analysing site traffic and improving content",
      "● Complying with legal obligations",
    ]},
    { id: "s3", title: "3. Cookies", body: [
      "We use cookies and local storage for:",
      "● Google Analytics for access analytics (see Section 4)",
      "● Saving language preferences (Japanese / English / Simplified Chinese / Spanish / French / German / Italian / Portuguese / Dutch / Korean / Arabic / Russian / Turkish / Polish / Swedish / Danish)",
      "● Temporarily storing shopping cart contents",
      "● Managing the cookie consent banner",
      'If you decline in the cookie consent banner, analytics cookies will not be set. You can also disable cookies in browser settings, though some features may not function correctly.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "This Site uses Google Analytics by Google LLC. It collects data anonymously via cookies and does not identify individuals.",
      "Data is sent to Google servers and handled per Google's Privacy Policy.",
      "To opt out: https://tools.google.com/dlpage/gaoptout",
      "Google Privacy Policy: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Sharing with Third Parties", body: [
      "We do not share your personal information except:",
      "● With your explicit consent",
      "● When required by law",
      "● With service providers necessary to operate the Site (carriers, Stripe, etc.).",
      "Key third-party services: Supabase (DB & auth) / Vercel (hosting) / Stripe (payments) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Security", body: [
      "We implement appropriate security measures to protect personal information.",
      "· All communications use HTTPS (TLS encryption).",
      "· Authentication is managed by Supabase Auth.",
      "· Payment info is processed by Stripe and never stored in our database.",
      "However, we cannot guarantee complete security over the internet.",
    ]},
    { id: "s7", title: "7. External Links", body: [
      "This Site links to Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub, and Suzuri.",
      "We are not responsible for their privacy practices. Please review each service's privacy policy.",
    ]},
    { id: "s8", title: "8. Children's Privacy", body: [
      "We do not knowingly collect personal information from children under 13. If we learn a child under 13 submitted info via our forms, we will delete it promptly.",
    ]},
    { id: "s9", title: "9. Your Rights", body: [
      "You may request:",
      "● Access and confirmation",
      "● Correction, addition, or deletion",
      "● Suspension of use or erasure",
      "Contact us via the contact form. We will respond after verifying your identity.",
    ]},
    { id: "s10", title: "10. Contact", body: [
      "For questions or requests about your personal information, please use the contact form on the Site.",
      "We will respond after verifying your identity, except where required by law.",
    ]},
    { id: "s11", title: "11. Changes to This Policy", body: [
      "This policy may be revised as necessary. Significant changes will be announced on on this page.",
      "The latest version is always available on this page.",
    ]},
  ],
};

const zh = {
  lang: "zh" as const,
  title: "隐私政策 / Cookie 政策",
  updated: "最后更新：2026年7月17日",
  intro: "rt18_formula1（以下简称“本站”）尊重用户隐私，致力于妥善处理个人信息。本政策说明本站收集、使用与管理信息的方式。",
  tocTitle: "目录",
  switchLabel: "中文",
  backHome: "← 返回首页",
  contact: "联系我们 →",
  sections: [
    { id: "s1", title: "1. 收集的信息", body: [
      "本站可能会收集以下信息：",
      "● 访问日志（IP 地址、浏览器类型、浏览页面、来源 URL、设备信息）：通过 Google Analytics 以匿名方式收集，不包含可识别个人身份的信息。",
      "● 咨询／委托表单：姓名、邮箱地址及表单中填写的内容。",
      "● 使用商店时：收货人姓名、地址、邮箱地址与订单内容。支付信息（信用卡号等）由 Stripe 安全处理，不会保存在本站服务器上。",
      "● Cookie 与本地存储：用于保存语言设置、购物车内容与 Cookie 同意状态等。",
    ]},
    { id: "s2", title: "2. 信息的使用目的", body: [
      "收集的信息仅用于以下目的：",
      "● 提供、改进与个性化服务",
      "● 回复咨询与委托",
      "● 处理商品订单与安排配送",
      "● 分析网站访问情况并改进内容",
      "● 履行法律法规规定的义务",
    ]},
    { id: "s3", title: "3. 关于 Cookie", body: [
      "本站出于以下目的使用 Cookie 与本地存储：",
      "● 通过 Google Analytics 进行访问分析（详见第 4 条）",
      "● 保存语言设置（日语／英语／简体中文／西班牙语／法语／德语／意大利语／葡萄牙语／荷兰语／韩语／阿拉伯语／俄语／土耳其语／波兰语／瑞典语）",
      "● 临时保存购物车信息",
      "● 管理 Cookie 同意横幅的显示",
      "如在首次访问时出现的 Cookie 同意横幅中选择“拒绝”，将不会设置分析类 Cookie。您也可以在浏览器设置中禁用 Cookie，但部分功能可能无法正常使用。",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "本站使用 Google LLC 提供的 Google Analytics。Google Analytics 使用 Cookie 收集访问数据，但不会收集可识别个人身份的信息。",
      "收集的数据将发送至 Google 服务器并保存，按照 Google 的隐私政策处理。",
      "如需拒绝数据收集，请使用 Google Analytics 停用浏览器插件（https://tools.google.com/dlpage/gaoptout）。",
      "Google 隐私政策：https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. 向第三方提供信息", body: [
      "除以下情形外，本站不会向第三方提供用户的个人信息：",
      "● 已取得用户本人同意时",
      "● 法律法规要求披露时",
      "● 向提供服务所必需的业务受托方（配送公司、Stripe 等支付服务）提供。这些企业不得将本站的个人信息用于约定目的之外。",
      "本站目前使用的主要第三方服务：",
      "  ・Supabase（数据库与认证）／Vercel（托管）／Stripe（支付）／Google Analytics／Google Forms",
    ]},
    { id: "s6", title: "6. 安全措施", body: [
      "本站采取适当的技术与组织安全措施，防止个人信息被未经授权访问、丢失、破坏、篡改或泄漏。",
      "・所有通信均通过 HTTPS（TLS 加密）保护。",
      "・认证功能由 Supabase Auth 管理。",
      "・支付信息由 Stripe 处理，绝不会保存在本站数据库中。",
      "但我们无法保证通过互联网传输信息的绝对安全。",
    ]},
    { id: "s7", title: "7. 外部链接", body: [
      "本站包含指向 Instagram、X（Twitter）、YouTube、TikTok、Tumblr、Bluesky、note、Threads、LINE、GitHub、Suzuri 等外部服务的链接。",
      "本站不对这些服务处理个人信息的方式负责，请查阅各服务的隐私政策。",
    ]},
    { id: "s8", title: "8. 未成年人隐私", body: [
      "本站不会有意收集 13 岁以下儿童的个人信息。如发现 13 岁以下儿童通过咨询表单提交了个人信息，将在确认后立即删除。",
    ]},
    { id: "s9", title: "9. 用户权利", body: [
      "对于提供给本站的个人信息，您可行使以下权利：",
      "● 请求披露与确认",
      "● 请求更正、补充或删除",
      "● 请求停止使用或清除",
      "请通过站内咨询表单与我们联系。我们将在核实本人身份后，在法律法规范围内处理。",
    ]},
    { id: "s10", title: "10. 联系我们", body: [
      "有关本政策的问题，或个人信息的披露、更正、删除请求，请通过站内咨询表单联系我们。",
      "除法律法规规定的义务外，我们将在核实本人身份后处理。",
    ]},
    { id: "s11", title: "11. 政策变更", body: [
      "本政策可能会根据需要修订。如有重要变更，将在本页面公布。",
      "最新版隐私政策始终发布于本页面。",
    ]},
  ],
};

const es = {
  lang: "es" as const,
  title: "Política de privacidad / Política de cookies",
  updated: "Última actualización: 17 de julio de 2026",
  intro: "rt18_formula1 (en adelante, «el Sitio») respeta la privacidad de los usuarios y se esfuerza por tratar adecuadamente la información personal. Esta política explica cómo el Sitio recopila, utiliza y gestiona la información.",
  tocTitle: "Índice",
  switchLabel: "Español",
  backHome: "← Volver al inicio",
  contact: "Contacto →",
  sections: [
    { id: "s1", title: "1. Información que recopilamos", body: [
      "El Sitio puede recopilar la siguiente información:",
      "● Registros de acceso (dirección IP, tipo de navegador, páginas visitadas, URL de referencia e información del dispositivo): recopilados de forma anonimizada mediante Google Analytics. No incluyen información que identifique a una persona.",
      "● Formularios de contacto y encargos: nombre, dirección de correo electrónico y el contenido introducido en el formulario.",
      "● Al utilizar la tienda: nombre y dirección de envío, correo electrónico y detalles del pedido. La información de pago (como el número de tarjeta de crédito) es procesada de forma segura por Stripe y no se almacena en los servidores del Sitio.",
      "● Cookies y almacenamiento local: se utilizan para guardar la configuración de idioma, el contenido del carrito y el estado de consentimiento de cookies, entre otros.",
    ]},
    { id: "s2", title: "2. Finalidad del uso de la información", body: [
      "La información recopilada se utiliza únicamente para los siguientes fines:",
      "● Prestación, mejora y personalización de los servicios",
      "● Respuesta a consultas y encargos",
      "● Procesamiento de pedidos y organización de la entrega",
      "● Análisis del tráfico del sitio y mejora del contenido",
      "● Cumplimiento de obligaciones legales",
    ]},
    { id: "s3", title: "3. Sobre las cookies", body: [
      "El Sitio utiliza cookies y almacenamiento local con los siguientes fines:",
      "● Análisis de acceso mediante Google Analytics (véase la sección 4)",
      "● Guardar la configuración de idioma (japonés / inglés / chino simplificado / español / francés / alemán / italiano / portugués / neerlandés / coreano / árabe / ruso / turco / polaco / sueco)",
      "● Almacenamiento temporal de la información del carrito de compra",
      "● Gestión de la visualización del banner de consentimiento de cookies",
      "Si seleccionas «Rechazar» en el banner de consentimiento de cookies que aparece en tu primera visita, no se instalarán cookies de análisis. También puedes desactivar las cookies en la configuración de tu navegador, aunque algunas funciones podrían no funcionar correctamente.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "El Sitio utiliza Google Analytics, proporcionado por Google LLC. Google Analytics utiliza cookies para recopilar datos de acceso, pero no recopila información que identifique a una persona.",
      "Los datos recopilados se envían a los servidores de Google y se almacenan y tratan conforme a la política de privacidad de Google.",
      "Para rechazar la recopilación de datos, utiliza el complemento de inhabilitación de Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Política de privacidad de Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Cesión de información a terceros", body: [
      "Salvo en los siguientes casos, el Sitio no cederá la información personal de los usuarios a terceros:",
      "● Cuando contemos con el consentimiento del propio usuario",
      "● Cuando la divulgación sea necesaria conforme a la ley",
      "● Cesión a proveedores necesarios para prestar el servicio (empresas de reparto, servicios de pago como Stripe, etc.). Estas empresas no pueden utilizar la información personal del Sitio para fines distintos de los previstos.",
      "Principales servicios de terceros que utiliza actualmente el Sitio:",
      "  ・Supabase (base de datos y autenticación) / Vercel (alojamiento) / Stripe (pagos) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Seguridad", body: [
      "El Sitio adopta medidas de seguridad técnicas y organizativas adecuadas para evitar el acceso no autorizado, la pérdida, la destrucción, la alteración y la filtración de información personal.",
      "・Todas las comunicaciones están protegidas mediante HTTPS (cifrado TLS).",
      "・La autenticación está gestionada por Supabase Auth.",
      "・La información de pago es procesada por Stripe y nunca se almacena en la base de datos del Sitio.",
      "No obstante, no podemos garantizar la seguridad completa de la transmisión de información a través de internet.",
    ]},
    { id: "s7", title: "7. Enlaces externos", body: [
      "El Sitio contiene enlaces a servicios externos como Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub y Suzuri.",
      "El Sitio no se responsabiliza del tratamiento de la información personal en estos servicios. Consulta la política de privacidad de cada servicio.",
    ]},
    { id: "s8", title: "8. Privacidad de los menores", body: [
      "El Sitio no recopila intencionadamente información personal de menores de 13 años. Si un menor de 13 años envía información personal a través del formulario de contacto, la eliminaremos rápidamente tras comprobarlo.",
    ]},
    { id: "s9", title: "9. Derechos de los usuarios", body: [
      "Puedes ejercer los siguientes derechos sobre la información personal que hayas proporcionado al Sitio:",
      "● Solicitud de divulgación y confirmación",
      "● Solicitud de corrección, adición o eliminación",
      "● Solicitud de suspensión del uso o borrado",
      "Realiza tu solicitud a través del formulario de contacto del sitio. Tras verificar tu identidad, responderemos dentro de los límites establecidos por la ley.",
    ]},
    { id: "s10", title: "10. Contacto", body: [
      "Para preguntas sobre esta política o solicitudes de divulgación, corrección o eliminación de información personal, contacta con nosotros a través del formulario de contacto del sitio.",
      "Salvo en los casos exigidos por obligaciones legales, responderemos tras verificar tu identidad.",
    ]},
    { id: "s11", title: "11. Cambios en esta política", body: [
      "Esta política puede revisarse cuando sea necesario. Los cambios importantes se anunciarán en esta página.",
      "La versión más reciente de la política de privacidad estará siempre publicada en esta página.",
    ]},
  ],
};

const fr = {
  lang: "fr" as const,
  title: "Politique de confidentialité / Politique relative aux cookies",
  updated: "Dernière mise à jour : 17 juillet 2026",
  intro: "rt18_formula1 (ci-après « le Site ») respecte la vie privée des utilisateurs et s’efforce de traiter les informations personnelles de manière appropriée. Cette politique explique comment le Site collecte, utilise et gère les informations.",
  tocTitle: "Sommaire",
  switchLabel: "Français",
  backHome: "← Retour à l’accueil",
  contact: "Contact →",
  sections: [
    { id: "s1", title: "1. Informations que nous collectons", body: [
      "Le Site peut collecter les informations suivantes :",
      "● Journaux d’accès (adresse IP, type de navigateur, pages visitées, URL de provenance et informations sur l’appareil) : collectés de manière anonymisée via Google Analytics. Ils ne contiennent aucune information permettant d’identifier une personne.",
      "● Formulaires de contact et de commande d’illustration : nom, adresse e-mail et contenu saisi dans le formulaire.",
      "● Lors de l’utilisation de la boutique : nom et adresse de livraison, adresse e-mail et détails de la commande. Les informations de paiement (comme le numéro de carte bancaire) sont traitées de manière sécurisée par Stripe et ne sont pas conservées sur les serveurs du Site.",
      "● Cookies et stockage local : utilisés notamment pour conserver les préférences de langue, le contenu du panier et l’état du consentement aux cookies.",
    ]},
    { id: "s2", title: "2. Finalités de l’utilisation des informations", body: [
      "Les informations collectées sont utilisées uniquement aux fins suivantes :",
      "● Fourniture, amélioration et personnalisation des services",
      "● Réponse aux demandes et aux commandes d’illustrations",
      "● Traitement des commandes et organisation de la livraison",
      "● Analyse du trafic du site et amélioration du contenu",
      "● Respect des obligations légales",
    ]},
    { id: "s3", title: "3. À propos des cookies", body: [
      "Le Site utilise des cookies et le stockage local aux fins suivantes :",
      "● Analyse d’audience via Google Analytics (voir la section 4)",
      "● Conservation des préférences de langue (japonais / anglais / chinois simplifié / espagnol / français / allemand / italien / portugais / néerlandais / coréen / arabe / russe / turc / polonais / suédois)",
      "● Stockage temporaire des informations du panier",
      "● Gestion de l’affichage de la bannière de consentement aux cookies",
      "Si vous sélectionnez « Refuser » dans la bannière de consentement aux cookies qui s’affiche lors de votre première visite, aucun cookie d’analyse ne sera installé. Vous pouvez également désactiver les cookies dans les paramètres de votre navigateur, mais certaines fonctionnalités risquent alors de ne pas fonctionner correctement.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Le Site utilise Google Analytics, fourni par Google LLC. Google Analytics utilise des cookies pour collecter des données d’audience, mais ne collecte aucune information permettant d’identifier une personne.",
      "Les données collectées sont envoyées aux serveurs de Google, où elles sont conservées et traitées conformément à la politique de confidentialité de Google.",
      "Pour refuser la collecte de données, utilisez le module complémentaire de désactivation de Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Politique de confidentialité de Google : https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Communication d’informations à des tiers", body: [
      "Sauf dans les cas suivants, le Site ne communiquera pas les informations personnelles des utilisateurs à des tiers :",
      "● Lorsque nous disposons du consentement de l’utilisateur concerné",
      "● Lorsque la divulgation est requise par la loi",
      "● Communication aux prestataires nécessaires à la fourniture du service (transporteurs, services de paiement tels que Stripe, etc.). Ces entreprises ne peuvent pas utiliser les informations personnelles du Site à des fins autres que celles prévues.",
      "Principaux services tiers actuellement utilisés par le Site :",
      "  ・Supabase (base de données et authentification) / Vercel (hébergement) / Stripe (paiements) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sécurité", body: [
      "Le Site met en œuvre des mesures de sécurité techniques et organisationnelles appropriées afin d’empêcher tout accès non autorisé, perte, destruction, altération ou fuite d’informations personnelles.",
      "・Toutes les communications sont protégées par HTTPS (chiffrement TLS).",
      "・L’authentification est gérée par Supabase Auth.",
      "・Les informations de paiement sont traitées par Stripe et ne sont jamais conservées dans la base de données du Site.",
      "Toutefois, nous ne pouvons pas garantir la sécurité totale de la transmission d’informations sur Internet.",
    ]},
    { id: "s7", title: "7. Liens externes", body: [
      "Le Site contient des liens vers des services externes tels qu’Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub et Suzuri.",
      "Le Site n’est pas responsable du traitement des informations personnelles par ces services. Veuillez consulter la politique de confidentialité de chaque service.",
    ]},
    { id: "s8", title: "8. Confidentialité des mineurs", body: [
      "Le Site ne collecte pas sciemment d’informations personnelles auprès d’enfants de moins de 13 ans. Si un enfant de moins de 13 ans envoie des informations personnelles via le formulaire de contact, nous les supprimerons rapidement après vérification.",
    ]},
    { id: "s9", title: "9. Droits des utilisateurs", body: [
      "Vous pouvez exercer les droits suivants concernant les informations personnelles que vous avez fournies au Site :",
      "● Demande de divulgation et de confirmation",
      "● Demande de correction, d’ajout ou de suppression",
      "● Demande de suspension de l’utilisation ou d’effacement",
      "Veuillez adresser votre demande via le formulaire de contact du site. Après vérification de votre identité, nous répondrons dans les limites prévues par la loi.",
    ]},
    { id: "s10", title: "10. Contact", body: [
      "Pour toute question sur cette politique ou toute demande de divulgation, de correction ou de suppression d’informations personnelles, contactez-nous via le formulaire de contact du site.",
      "Sauf dans les cas exigés par des obligations légales, nous répondrons après vérification de votre identité.",
    ]},
    { id: "s11", title: "11. Modifications de cette politique", body: [
      "Cette politique peut être révisée si nécessaire. Les modifications importantes seront annoncées sur cette page.",
      "La version la plus récente de la politique de confidentialité sera toujours publiée sur cette page.",
    ]},
  ],
};

const de = {
  lang: "de" as const,
  title: "Datenschutzerklärung / Cookie-Richtlinie",
  updated: "Zuletzt aktualisiert: 17. Juli 2026",
  intro: "rt18_formula1 (im Folgenden „die Website“) respektiert die Privatsphäre der Nutzer und bemüht sich um einen angemessenen Umgang mit personenbezogenen Daten. Diese Richtlinie erklärt, wie die Website Informationen erfasst, verwendet und verwaltet.",
  tocTitle: "Inhaltsverzeichnis",
  switchLabel: "Deutsch",
  backHome: "← Zurück zur Startseite",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Informationen, die wir erfassen", body: [
      "Die Website kann die folgenden Informationen erfassen:",
      "● Zugriffsprotokolle (IP-Adresse, Browsertyp, besuchte Seiten, Referrer-URL und Geräteinformationen): werden über Google Analytics in anonymisierter Form erfasst. Sie enthalten keine Informationen, die eine Person identifizieren.",
      "● Kontakt- und Auftragsformulare: Name, E-Mail-Adresse und die im Formular eingegebenen Inhalte.",
      "● Bei Nutzung des Shops: Name und Adresse für die Lieferung, E-Mail-Adresse und Bestelldetails. Zahlungsinformationen (wie die Kreditkartennummer) werden sicher von Stripe verarbeitet und nicht auf den Servern der Website gespeichert.",
      "● Cookies und lokaler Speicher: werden unter anderem verwendet, um Spracheinstellungen, den Inhalt des Warenkorbs und den Status der Cookie-Einwilligung zu speichern.",
    ]},
    { id: "s2", title: "2. Zwecke der Verwendung der Informationen", body: [
      "Die erfassten Informationen werden ausschließlich für die folgenden Zwecke verwendet:",
      "● Bereitstellung, Verbesserung und Personalisierung der Dienste",
      "● Beantwortung von Anfragen und Illustrationsaufträgen",
      "● Bearbeitung von Bestellungen und Organisation der Lieferung",
      "● Analyse des Website-Verkehrs und Verbesserung der Inhalte",
      "● Erfüllung gesetzlicher Verpflichtungen",
    ]},
    { id: "s3", title: "3. Über Cookies", body: [
      "Die Website verwendet Cookies und lokalen Speicher für die folgenden Zwecke:",
      "● Zugriffsanalyse über Google Analytics (siehe Abschnitt 4)",
      "● Speicherung der Spracheinstellungen (Japanisch / Englisch / vereinfachtes Chinesisch / Spanisch / Französisch / Deutsch / Italienisch / Portugiesisch / Niederländisch / Koreanisch / Arabisch / Russisch / Türkisch / Polnisch / Schwedisch)",
      "● Vorübergehende Speicherung der Warenkorb-Informationen",
      "● Steuerung der Anzeige des Cookie-Einwilligungsbanners",
      "Wenn Sie im Cookie-Einwilligungsbanner, das bei Ihrem ersten Besuch angezeigt wird, „Ablehnen“ auswählen, werden keine Analyse-Cookies gesetzt. Sie können Cookies auch in den Einstellungen Ihres Browsers deaktivieren, dann funktionieren einige Funktionen möglicherweise nicht ordnungsgemäß.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Die Website verwendet Google Analytics, bereitgestellt von Google LLC. Google Analytics verwendet Cookies, um Zugriffsdaten zu erfassen, erfasst jedoch keine Informationen, die eine Person identifizieren.",
      "Die erfassten Daten werden an die Server von Google gesendet, dort gespeichert und gemäß der Datenschutzerklärung von Google behandelt.",
      "Um die Datenerfassung abzulehnen, verwenden Sie das Browser-Add-on zur Deaktivierung von Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Datenschutzerklärung von Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Weitergabe von Informationen an Dritte", body: [
      "Außer in den folgenden Fällen gibt die Website personenbezogene Daten der Nutzer nicht an Dritte weiter:",
      "● Wenn die Einwilligung des betreffenden Nutzers vorliegt",
      "● Wenn die Offenlegung gesetzlich erforderlich ist",
      "● Weitergabe an Dienstleister, die für die Bereitstellung des Dienstes erforderlich sind (Versandunternehmen, Zahlungsdienste wie Stripe usw.). Diese Unternehmen dürfen die personenbezogenen Daten der Website nicht für andere als die vorgesehenen Zwecke verwenden.",
      "Wichtige Drittanbieter-Dienste, die die Website derzeit nutzt:",
      "  ・Supabase (Datenbank und Authentifizierung) / Vercel (Hosting) / Stripe (Zahlungen) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sicherheit", body: [
      "Die Website ergreift angemessene technische und organisatorische Sicherheitsmaßnahmen, um unbefugten Zugriff, Verlust, Zerstörung, Veränderung und das Durchsickern personenbezogener Daten zu verhindern.",
      "・Alle Kommunikationen sind durch HTTPS (TLS-Verschlüsselung) geschützt.",
      "・Die Authentifizierung wird von Supabase Auth verwaltet.",
      "・Zahlungsinformationen werden von Stripe verarbeitet und niemals in der Datenbank der Website gespeichert.",
      "Wir können jedoch die vollständige Sicherheit der Informationsübertragung über das Internet nicht garantieren.",
    ]},
    { id: "s7", title: "7. Externe Links", body: [
      "Die Website enthält Links zu externen Diensten wie Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub und Suzuri.",
      "Die Website ist nicht für den Umgang dieser Dienste mit personenbezogenen Daten verantwortlich. Bitte lesen Sie die Datenschutzerklärung jedes Dienstes.",
    ]},
    { id: "s8", title: "8. Privatsphäre von Minderjährigen", body: [
      "Die Website erfasst nicht wissentlich personenbezogene Daten von Kindern unter 13 Jahren. Wenn ein Kind unter 13 Jahren personenbezogene Daten über das Kontaktformular sendet, löschen wir diese nach Prüfung umgehend.",
    ]},
    { id: "s9", title: "9. Rechte der Nutzer", body: [
      "Sie können die folgenden Rechte in Bezug auf die personenbezogenen Daten ausüben, die Sie der Website bereitgestellt haben:",
      "● Antrag auf Offenlegung und Bestätigung",
      "● Antrag auf Korrektur, Ergänzung oder Löschung",
      "● Antrag auf Aussetzung der Verwendung oder Löschung",
      "Bitte richten Sie Ihren Antrag über das Kontaktformular der Website an uns. Nach Überprüfung Ihrer Identität antworten wir im Rahmen der gesetzlichen Bestimmungen.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "Bei Fragen zu dieser Richtlinie oder Anträgen auf Offenlegung, Korrektur oder Löschung personenbezogener Daten kontaktieren Sie uns bitte über das Kontaktformular der Website.",
      "Außer in Fällen, die durch gesetzliche Verpflichtungen erforderlich sind, antworten wir nach Überprüfung Ihrer Identität.",
    ]},
    { id: "s11", title: "11. Änderungen dieser Richtlinie", body: [
      "Diese Richtlinie kann bei Bedarf überarbeitet werden. Wichtige Änderungen werden auf dieser Seite bekannt gegeben.",
      "Die neueste Version der Datenschutzerklärung wird immer auf dieser Seite veröffentlicht.",
    ]},
  ],
};

const it = {
  lang: "it" as const,
  title: "Informativa sulla privacy / Politica sui cookie",
  updated: "Ultimo aggiornamento: 17 luglio 2026",
  intro: "rt18_formula1 (di seguito «il Sito») rispetta la privacy degli utenti e si impegna a gestire adeguatamente i dati personali. Questa informativa spiega come il Sito raccoglie, utilizza e gestisce le informazioni.",
  tocTitle: "Indice",
  switchLabel: "Italiano",
  backHome: "← Torna alla home",
  contact: "Contatti →",
  sections: [
    { id: "s1", title: "1. Informazioni che raccogliamo", body: [
      "Il Sito può raccogliere le seguenti informazioni:",
      "● Registri di accesso (indirizzo IP, tipo di browser, pagine visitate, URL di provenienza e informazioni sul dispositivo): raccolti in forma anonima tramite Google Analytics. Non contengono informazioni che identificano una persona.",
      "● Moduli di contatto e di commissione: nome, indirizzo e-mail e contenuti inseriti nel modulo.",
      "● In caso di utilizzo del negozio: nome e indirizzo per la consegna, indirizzo e-mail e dettagli dell’ordine. Le informazioni di pagamento (come il numero della carta di credito) sono elaborate in modo sicuro da Stripe e non vengono conservate sui server del Sito.",
      "● Cookie e archiviazione locale: utilizzati, tra l’altro, per salvare le preferenze di lingua, il contenuto del carrello e lo stato del consenso ai cookie.",
    ]},
    { id: "s2", title: "2. Finalità di utilizzo delle informazioni", body: [
      "Le informazioni raccolte vengono utilizzate esclusivamente per le seguenti finalità:",
      "● Fornitura, miglioramento e personalizzazione dei servizi",
      "● Risposta a richieste e commissioni di illustrazioni",
      "● Elaborazione degli ordini e organizzazione della consegna",
      "● Analisi del traffico del sito e miglioramento dei contenuti",
      "● Adempimento di obblighi di legge",
    ]},
    { id: "s3", title: "3. Informazioni sui cookie", body: [
      "Il Sito utilizza cookie e archiviazione locale per le seguenti finalità:",
      "● Analisi degli accessi tramite Google Analytics (vedi sezione 4)",
      "● Salvataggio delle preferenze di lingua (giapponese / inglese / cinese semplificato / spagnolo / francese / tedesco / italiano / portoghese / olandese / coreano / arabo / russo / turco / polacco / svedese)",
      "● Salvataggio temporaneo delle informazioni del carrello",
      "● Controllo della visualizzazione del banner di consenso ai cookie",
      "Se nel banner di consenso ai cookie mostrato alla prima visita selezioni «Rifiuta», non verranno impostati cookie di analisi. Puoi anche disattivare i cookie nelle impostazioni del browser, ma in tal caso alcune funzioni potrebbero non funzionare correttamente.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Il Sito utilizza Google Analytics, fornito da Google LLC. Google Analytics utilizza cookie per raccogliere dati di accesso, ma non raccoglie informazioni che identificano una persona.",
      "I dati raccolti vengono inviati ai server di Google, dove sono conservati e gestiti in conformità con l’informativa sulla privacy di Google.",
      "Per rifiutare la raccolta dei dati, utilizza il componente aggiuntivo del browser per la disattivazione di Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Informativa sulla privacy di Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Condivisione delle informazioni con terzi", body: [
      "Salvo nei casi seguenti, il Sito non condivide i dati personali degli utenti con terzi:",
      "● Quando è presente il consenso dell’utente interessato",
      "● Quando la divulgazione è richiesta dalla legge",
      "● Condivisione con fornitori di servizi necessari per l’erogazione del servizio (aziende di spedizione, servizi di pagamento come Stripe, ecc.). Tali aziende non possono utilizzare i dati personali del Sito per finalità diverse da quelle previste.",
      "Principali servizi di terze parti attualmente utilizzati dal Sito:",
      "  ・Supabase (database e autenticazione) / Vercel (hosting) / Stripe (pagamenti) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sicurezza", body: [
      "Il Sito adotta adeguate misure di sicurezza tecniche e organizzative per prevenire accessi non autorizzati, perdita, distruzione, alterazione e fuga di dati personali.",
      "・Tutte le comunicazioni sono protette da HTTPS (crittografia TLS).",
      "・L’autenticazione è gestita da Supabase Auth.",
      "・Le informazioni di pagamento sono elaborate da Stripe e non vengono mai conservate nel database del Sito.",
      "Non possiamo tuttavia garantire la completa sicurezza della trasmissione di informazioni su Internet.",
    ]},
    { id: "s7", title: "7. Link esterni", body: [
      "Il Sito contiene link a servizi esterni come Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub e Suzuri.",
      "Il Sito non è responsabile del trattamento dei dati personali da parte di tali servizi. Leggi l’informativa sulla privacy di ciascun servizio.",
    ]},
    { id: "s8", title: "8. Privacy dei minori", body: [
      "Il Sito non raccoglie consapevolmente dati personali di minori di 13 anni. Se un minore di 13 anni invia dati personali tramite il modulo di contatto, li elimineremo prontamente dopo la verifica.",
    ]},
    { id: "s9", title: "9. Diritti degli utenti", body: [
      "Puoi esercitare i seguenti diritti in relazione ai dati personali forniti al Sito:",
      "● Richiesta di divulgazione e conferma",
      "● Richiesta di correzione, integrazione o cancellazione",
      "● Richiesta di sospensione dell’utilizzo o di cancellazione",
      "Indirizza la tua richiesta tramite il modulo di contatto del sito. Dopo la verifica della tua identità, risponderemo nei limiti previsti dalla legge.",
    ]},
    { id: "s10", title: "10. Contatti", body: [
      "Per domande su questa informativa o richieste di divulgazione, correzione o cancellazione dei dati personali, contattaci tramite il modulo di contatto del sito.",
      "Salvo nei casi richiesti da obblighi di legge, risponderemo dopo la verifica della tua identità.",
    ]},
    { id: "s11", title: "11. Modifiche a questa informativa", body: [
      "Questa informativa può essere rivista se necessario. Le modifiche importanti saranno annunciate su questa pagina.",
      "La versione più recente dell’informativa sulla privacy sarà sempre pubblicata su questa pagina.",
    ]},
  ],
};

const pt = {
  lang: "pt" as const,
  title: "Política de privacidade / Política de cookies",
  updated: "Última atualização: 17 de julho de 2026",
  intro: "rt18_formula1 (doravante «o Site») respeita a privacidade dos usuários e se compromete a gerenciar adequadamente os dados pessoais. Esta política explica como o Site coleta, utiliza e gerencia as informações.",
  tocTitle: "Índice",
  switchLabel: "Português",
  backHome: "← Voltar ao início",
  contact: "Contato →",
  sections: [
    { id: "s1", title: "1. Informações que coletamos", body: [
      "O Site pode coletar as seguintes informações:",
      "● Registros de acesso (endereço IP, tipo de navegador, páginas visitadas, URL de origem e informações do dispositivo): coletados de forma anônima por meio do Google Analytics. Não contêm informações que identifiquem uma pessoa.",
      "● Formulários de contato e de encomenda: nome, endereço de e-mail e conteúdo inserido no formulário.",
      "● No caso de uso da loja: nome e endereço para entrega, endereço de e-mail e detalhes do pedido. As informações de pagamento (como o número do cartão de crédito) são processadas com segurança pela Stripe e não são armazenadas nos servidores do Site.",
      "● Cookies e armazenamento local: utilizados, entre outras coisas, para salvar as preferências de idioma, o conteúdo do carrinho e o status do consentimento de cookies.",
    ]},
    { id: "s2", title: "2. Finalidade do uso das informações", body: [
      "As informações coletadas são utilizadas exclusivamente para as seguintes finalidades:",
      "● Fornecimento, melhoria e personalização dos serviços",
      "● Resposta a solicitações e encomendas de ilustrações",
      "● Processamento de pedidos e organização da entrega",
      "● Análise do tráfego do site e melhoria do conteúdo",
      "● Cumprimento de obrigações legais",
    ]},
    { id: "s3", title: "3. Informações sobre cookies", body: [
      "O Site utiliza cookies e armazenamento local para as seguintes finalidades:",
      "● Análise de acessos por meio do Google Analytics (veja a seção 4)",
      "● Salvamento das preferências de idioma (japonês / inglês / chinês simplificado / espanhol / francês / alemão / italiano / português / neerlandês / coreano / árabe / russo / turco / polonês / sueco)",
      "● Salvamento temporário das informações do carrinho",
      "● Controle da exibição do banner de consentimento de cookies",
      "Se no banner de consentimento de cookies exibido na primeira visita você selecionar «Recusar», nenhum cookie de análise será definido. Você também pode desativar os cookies nas configurações do navegador, mas nesse caso algumas funções podem não funcionar corretamente.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "O Site utiliza o Google Analytics, fornecido pela Google LLC. O Google Analytics utiliza cookies para coletar dados de acesso, mas não coleta informações que identifiquem uma pessoa.",
      "Os dados coletados são enviados aos servidores do Google, onde são armazenados e gerenciados de acordo com a política de privacidade do Google.",
      "Para recusar a coleta de dados, utilize o complemento do navegador para desativar o Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Política de privacidade do Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Compartilhamento de informações com terceiros", body: [
      "Exceto nos casos a seguir, o Site não compartilha os dados pessoais dos usuários com terceiros:",
      "● Quando há o consentimento do usuário em questão",
      "● Quando a divulgação é exigida por lei",
      "● Compartilhamento com prestadores de serviços necessários para a prestação do serviço (empresas de envio, serviços de pagamento como Stripe, etc.). Essas empresas não podem utilizar os dados pessoais do Site para finalidades diferentes das previstas.",
      "Principais serviços de terceiros atualmente utilizados pelo Site:",
      "  ・Supabase (banco de dados e autenticação) / Vercel (hospedagem) / Stripe (pagamentos) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Segurança", body: [
      "O Site adota medidas de segurança técnicas e organizacionais adequadas para prevenir acesso não autorizado, perda, destruição, alteração e vazamento de dados pessoais.",
      "・Todas as comunicações são protegidas por HTTPS (criptografia TLS).",
      "・A autenticação é gerenciada pelo Supabase Auth.",
      "・As informações de pagamento são processadas pela Stripe e nunca são armazenadas no banco de dados do Site.",
      "No entanto, não podemos garantir a segurança completa da transmissão de informações pela Internet.",
    ]},
    { id: "s7", title: "7. Links externos", body: [
      "O Site contém links para serviços externos como Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub e Suzuri.",
      "O Site não é responsável pelo tratamento de dados pessoais por esses serviços. Leia a política de privacidade de cada serviço.",
    ]},
    { id: "s8", title: "8. Privacidade de menores", body: [
      "O Site não coleta conscientemente dados pessoais de menores de 13 anos. Se um menor de 13 anos enviar dados pessoais pelo formulário de contato, eles serão excluídos prontamente após a verificação.",
    ]},
    { id: "s9", title: "9. Direitos dos usuários", body: [
      "Você pode exercer os seguintes direitos em relação aos dados pessoais fornecidos ao Site:",
      "● Solicitação de divulgação e confirmação",
      "● Solicitação de correção, complementação ou exclusão",
      "● Solicitação de suspensão do uso ou de exclusão",
      "Envie sua solicitação pelo formulário de contato do site. Após a verificação da sua identidade, responderemos dentro dos limites previstos em lei.",
    ]},
    { id: "s10", title: "10. Contato", body: [
      "Para dúvidas sobre esta política ou solicitações de divulgação, correção ou exclusão de dados pessoais, entre em contato pelo formulário de contato do site.",
      "Exceto nos casos exigidos por obrigações legais, responderemos após a verificação da sua identidade.",
    ]},
    { id: "s11", title: "11. Alterações nesta política", body: [
      "Esta política pode ser revisada quando necessário. Alterações importantes serão anunciadas nesta página.",
      "A versão mais recente da política de privacidade estará sempre publicada nesta página.",
    ]},
  ],
};

const nl = {
  lang: "nl" as const,
  title: "Privacybeleid / Cookiebeleid",
  updated: "Laatst bijgewerkt: 17 juli 2026",
  intro: "rt18_formula1 (hierna «de Site») respecteert de privacy van gebruikers en zet zich in voor een zorgvuldige omgang met persoonsgegevens. Dit beleid legt uit hoe de Site informatie verzamelt, gebruikt en beheert.",
  tocTitle: "Inhoudsopgave",
  switchLabel: "Nederlands",
  backHome: "← Terug naar home",
  contact: "Contact →",
  sections: [
    { id: "s1", title: "1. Informatie die we verzamelen", body: [
      "De Site kan de volgende informatie verzamelen:",
      "● Toegangslogboeken (IP-adres, browsertype, bezochte pagina's, verwijzende URL en apparaatinformatie): anoniem verzameld via Google Analytics. Deze bevatten geen informatie waarmee een persoon kan worden geïdentificeerd.",
      "● Contact- en bestelformulieren: naam, e-mailadres en de in het formulier ingevoerde inhoud.",
      "● Bij gebruik van de winkel: naam en adres voor levering, e-mailadres en bestelgegevens. Betalingsinformatie (zoals creditcardnummer) wordt veilig verwerkt door Stripe en niet opgeslagen op de servers van de Site.",
      "● Cookies en lokale opslag: onder meer gebruikt om taalvoorkeuren, inhoud van de winkelwagen en de status van cookie-toestemming op te slaan.",
    ]},
    { id: "s2", title: "2. Doel van het gebruik van informatie", body: [
      "Verzamelde informatie wordt uitsluitend voor de volgende doelen gebruikt:",
      "● Het leveren, verbeteren en personaliseren van diensten",
      "● Het beantwoorden van vragen en illustratiebestellingen",
      "● Het verwerken van bestellingen en regelen van levering",
      "● Het analyseren van websiteverkeer en verbeteren van inhoud",
      "● Het voldoen aan wettelijke verplichtingen",
    ]},
    { id: "s3", title: "3. Over cookies", body: [
      "De Site gebruikt cookies en lokale opslag voor de volgende doelen:",
      "● Toegangsanalyse via Google Analytics (zie paragraaf 4)",
      "● Opslaan van taalvoorkeuren (Japans / Engels / Vereenvoudigd Chinees / Spaans / Frans / Duits / Italiaans / Portugees / Nederlands / Koreaans / Arabisch / Russisch / Turks / Pools / Zweeds)",
      "● Tijdelijk opslaan van winkelwageninformatie",
      "● Beheren van de weergave van de cookie-toestemmingsbanner",
      "Als je in de cookie-toestemmingsbanner bij je eerste bezoek «Weigeren» selecteert, worden er geen analytische cookies geplaatst. Je kunt cookies ook uitschakelen in je browserinstellingen, maar dan werken sommige functies mogelijk niet correct.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "De Site gebruikt Google Analytics van Google LLC. Google Analytics gebruikt cookies om toegangsgegevens te verzamelen, maar verzamelt geen informatie waarmee een persoon kan worden geïdentificeerd.",
      "Verzamelde gegevens worden naar de servers van Google gestuurd, waar ze worden opgeslagen en beheerd volgens het privacybeleid van Google.",
      "Gebruik om gegevensverzameling te weigeren de browser-add-on om Google Analytics uit te schakelen (https://tools.google.com/dlpage/gaoptout).",
      "Privacybeleid van Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Delen van informatie met derden", body: [
      "Behalve in de volgende gevallen deelt de Site persoonsgegevens van gebruikers niet met derden:",
      "● Wanneer de betreffende gebruiker toestemming heeft gegeven",
      "● Wanneer openbaarmaking wettelijk vereist is",
      "● Delen met dienstverleners die nodig zijn voor het leveren van de service (verzendbedrijven, betalingsdiensten zoals Stripe, enz.). Deze bedrijven mogen persoonsgegevens van de Site niet voor andere doelen gebruiken.",
      "Belangrijkste diensten van derden die de Site momenteel gebruikt:",
      "  ・Supabase (database en authenticatie) / Vercel (hosting) / Stripe (betalingen) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Beveiliging", body: [
      "De Site neemt passende technische en organisatorische beveiligingsmaatregelen om ongeautoriseerde toegang, verlies, vernietiging, wijziging en lekken van persoonsgegevens te voorkomen.",
      "・Alle communicatie is beveiligd met HTTPS (TLS-versleuteling).",
      "・Authenticatie wordt beheerd door Supabase Auth.",
      "・Betalingsinformatie wordt verwerkt door Stripe en nooit opgeslagen in de database van de Site.",
      "We kunnen echter geen volledige veiligheid van informatieoverdracht via internet garanderen.",
    ]},
    { id: "s7", title: "7. Externe links", body: [
      "De Site bevat links naar externe diensten zoals Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub en Suzuri.",
      "De Site is niet verantwoordelijk voor de verwerking van persoonsgegevens door deze diensten. Lees het privacybeleid van elke dienst.",
    ]},
    { id: "s8", title: "8. Privacy van minderjarigen", body: [
      "De Site verzamelt niet bewust persoonsgegevens van kinderen jonger dan 13 jaar. Als een kind jonger dan 13 persoonsgegevens via het contactformulier verzendt, worden deze na controle onmiddellijk verwijderd.",
    ]},
    { id: "s9", title: "9. Rechten van gebruikers", body: [
      "Je kunt de volgende rechten uitoefenen met betrekking tot persoonsgegevens die aan de Site zijn verstrekt:",
      "● Verzoek om openbaarmaking en bevestiging",
      "● Verzoek om correctie, aanvulling of verwijdering",
      "● Verzoek om stopzetting van gebruik of verwijdering",
      "Stuur je verzoek via het contactformulier op de site. Na verificatie van je identiteit reageren we binnen de wettelijke grenzen.",
    ]},
    { id: "s10", title: "10. Contact", body: [
      "Neem voor vragen over dit beleid of verzoeken om openbaarmaking, correctie of verwijdering van persoonsgegevens contact op via het contactformulier op de site.",
      "Behalve wanneer wettelijk vereist, reageren we na verificatie van je identiteit.",
    ]},
    { id: "s11", title: "11. Wijzigingen in dit beleid", body: [
      "Dit beleid kan indien nodig worden herzien. Belangrijke wijzigingen worden op deze pagina aangekondigd.",
      "De nieuwste versie van het privacybeleid wordt altijd op deze pagina gepubliceerd.",
    ]},
  ],
};

const ko = {
  lang: "ko" as const,
  title: "개인정보처리방침 / 쿠키 정책",
  updated: "최종 업데이트: 2026년 7월 17일",
  intro: "rt18_formula1(이하 “본 사이트”)은 이용자의 개인정보를 존중하며, 개인정보의 적절한 취급을 위해 노력합니다. 본 방침은 본 사이트에서 정보를 수집·이용·관리하는 방법을 설명합니다.",
  tocTitle: "목차",
  switchLabel: "한국어",
  backHome: "← 홈으로 돌아가기",
  contact: "문의하기 →",
  sections: [
    { id: "s1", title: "1. 수집하는 정보", body: [
      "본 사이트는 다음과 같은 정보를 수집할 수 있습니다.",
      "● 접속 로그(IP 주소, 브라우저 종류, 방문 페이지, 유입 URL, 기기 정보): Google Analytics를 통해 익명화된 상태로 수집됩니다. 개인을 식별할 수 있는 정보는 포함되지 않습니다.",
      "● 문의·의뢰 양식: 이름, 이메일 주소, 양식에 입력한 내용.",
      "● 숍 이용 시: 배송지 이름, 주소, 이메일 주소, 주문 내용. 결제 정보(신용카드 번호 등)는 Stripe를 통해 안전하게 처리되며, 본 사이트의 서버에 저장되지 않습니다.",
      "● 쿠키·로컬 스토리지: 언어 설정, 장바구니 내용, 쿠키 동의 상태 등을 저장하기 위해 사용합니다.",
    ]},
    { id: "s2", title: "2. 정보 이용 목적", body: [
      "수집한 정보는 다음 목적에 한해 사용합니다.",
      "● 서비스 제공·개선·개인화",
      "● 문의와 일러스트 의뢰에 대한 응대",
      "● 상품 주문 처리와 배송 준비",
      "● 사이트 접속 현황 분석과 콘텐츠 개선",
      "● 법령상 의무 이행",
    ]},
    { id: "s3", title: "3. 쿠키 안내", body: [
      "본 사이트는 다음 목적으로 쿠키와 로컬 스토리지를 사용합니다.",
      "● Google Analytics를 통한 접속 분석(자세한 내용은 제4항 참조)",
      "● 언어 설정(일본어 / 영어 / 중국어 간체 / 스페인어 / 프랑스어 / 독일어 / 이탈리아어 / 포르투갈어 / 네덜란드어 / 한국어 / 아랍어 / 러시아어 / 터키어 / 폴란드어 / 스웨덴어) 저장",
      "● 장바구니 정보의 임시 저장",
      "● 쿠키 동의 배너 표시 관리",
      "첫 방문 시 표시되는 쿠키 동의 배너에서 “동의하지 않음”을 선택하면 분석용 쿠키는 설정되지 않습니다. 브라우저 설정에서 쿠키를 비활성화할 수도 있지만, 일부 기능이 정상적으로 동작하지 않을 수 있습니다.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "본 사이트는 Google LLC가 제공하는 Google Analytics를 사용합니다. Google Analytics는 쿠키를 이용해 접속 데이터를 수집하지만, 개인을 식별할 수 있는 정보는 수집하지 않습니다.",
      "수집된 데이터는 Google의 서버로 전송·보관되며, Google의 개인정보처리방침에 따라 취급됩니다.",
      "데이터 수집을 거부하려면 Google Analytics 차단 브라우저 부가기능(https://tools.google.com/dlpage/gaoptout)을 이용해 주세요.",
      "Google 개인정보처리방침: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. 제3자 정보 제공", body: [
      "본 사이트는 다음 경우를 제외하고 이용자의 개인정보를 제3자에게 제공하지 않습니다.",
      "● 이용자 본인의 동의가 있는 경우",
      "● 법령에 따라 공개가 필요한 경우",
      "● 서비스 제공에 필요한 업무 수탁자(배송업체, Stripe 등 결제 서비스)에게 제공하는 경우. 이들 사업자는 본 사이트의 개인정보를 목적 외로 사용할 수 없습니다.",
      "현재 본 사이트가 이용하는 주요 제3자 서비스:",
      "  ・Supabase(DB·인증) / Vercel(호스팅) / Stripe(결제) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. 보안", body: [
      "본 사이트는 개인정보에 대한 무단 접근, 분실, 파괴, 변조, 유출을 방지하기 위해 적절한 기술적·조직적 보안 조치를 취하고 있습니다.",
      "・모든 통신은 HTTPS(TLS 암호화)로 보호됩니다.",
      "・인증 기능은 Supabase Auth로 관리됩니다.",
      "・결제 정보는 Stripe가 처리하며, 본 사이트의 데이터베이스에 저장되지 않습니다.",
      "다만 인터넷을 통한 정보 전송의 완전한 안전성을 보장할 수는 없습니다.",
    ]},
    { id: "s7", title: "7. 외부 링크", body: [
      "본 사이트에는 Instagram, X(Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub, Suzuri 등 외부 서비스로의 링크가 포함되어 있습니다.",
      "해당 서비스에서의 개인정보 취급에 대해 본 사이트는 책임지지 않습니다. 각 서비스의 개인정보처리방침을 확인해 주세요.",
    ]},
    { id: "s8", title: "8. 미성년자의 개인정보", body: [
      "본 사이트는 13세 미만 아동의 개인정보를 의도적으로 수집하지 않습니다. 13세 미만 아동이 문의 양식을 통해 개인정보를 전송한 경우, 확인 후 신속히 삭제합니다.",
    ]},
    { id: "s9", title: "9. 이용자의 권리", body: [
      "본 사이트에 제공한 개인정보에 대해 다음 권리를 행사할 수 있습니다.",
      "● 공개·확인 요청",
      "● 정정·추가·삭제 요청",
      "● 이용 중지·삭제 요청",
      "요청은 사이트 내 문의 양식을 통해 연락해 주세요. 본인 확인 후 법령의 범위 내에서 대응하겠습니다.",
    ]},
    { id: "s10", title: "10. 문의", body: [
      "본 방침에 관한 질문이나 개인정보의 공개·정정·삭제 요청은 사이트 내 문의 양식을 통해 연락해 주세요.",
      "법령상 의무에 따른 경우를 제외하고, 본인 확인 후 대응하겠습니다.",
    ]},
    { id: "s11", title: "11. 방침 변경", body: [
      "본 방침은 필요에 따라 개정될 수 있습니다. 중요한 변경이 있는 경우 본 페이지에서 알려 드립니다.",
      "최신 개인정보처리방침은 항상 본 페이지에 게시됩니다.",
    ]},
  ],
};

const ar = {
  lang: "ar" as const,
  title: "سياسة الخصوصية / سياسة ملفات تعريف الارتباط",
  updated: "آخر تحديث: 17 يوليو 2026",
  intro: "يحترم موقع rt18_formula1 (المشار إليه فيما يلي بـ«هذا الموقع») خصوصية المستخدمين ويسعى إلى التعامل السليم مع المعلومات الشخصية. توضح هذه السياسة كيفية جمع المعلومات واستخدامها وإدارتها في هذا الموقع.",
  tocTitle: "المحتويات",
  switchLabel: "العربية",
  backHome: "العودة إلى الصفحة الرئيسية →",
  contact: "اتصل بنا ←",
  sections: [
    { id: "s1", title: "1. المعلومات التي نجمعها", body: [
      "قد يجمع هذا الموقع المعلومات التالية:",
      "● سجلات الوصول (عنوان IP، نوع المتصفح، الصفحات التي تمت زيارتها، عنوان URL المُحيل، معلومات الجهاز): تُجمع بصورة مجهولة الهوية عبر Google Analytics، ولا تتضمن معلومات يمكن أن تحدد هوية الأفراد.",
      "● نماذج الاستفسار والطلب: الاسم، عنوان البريد الإلكتروني، ومحتوى النموذج المُدخل.",
      "● عند استخدام المتجر: اسم المستلم، العنوان، عنوان البريد الإلكتروني، وتفاصيل الطلب. تُعالج معلومات الدفع (مثل أرقام بطاقات الائتمان) بأمان عبر Stripe ولا تُحفظ على خوادم هذا الموقع.",
      "● ملفات تعريف الارتباط والتخزين المحلي: تُستخدم لحفظ إعدادات اللغة ومحتويات سلة التسوق وحالة الموافقة على ملفات تعريف الارتباط وغيرها.",
    ]},
    { id: "s2", title: "2. أغراض استخدام المعلومات", body: [
      "تُستخدم المعلومات المجموعة للأغراض التالية فقط:",
      "● تقديم الخدمات وتحسينها وتخصيصها",
      "● الرد على الاستفسارات وطلبات الرسومات",
      "● معالجة طلبات المنتجات والتحضير للشحن",
      "● تحليل حركة زيارات الموقع وتحسين المحتوى",
      "● الوفاء بالالتزامات القانونية",
    ]},
    { id: "s3", title: "3. ملفات تعريف الارتباط", body: [
      "يستخدم هذا الموقع ملفات تعريف الارتباط والتخزين المحلي للأغراض التالية:",
      "● تحليل حركة الزيارات عبر Google Analytics (انظر القسم 4 للتفاصيل)",
      "● حفظ إعدادات اللغة (اليابانية / الإنجليزية / الصينية المبسطة / الإسبانية / الفرنسية / الألمانية / الإيطالية / البرتغالية / الهولندية / الكورية / العربية / الروسية / التركية / البولندية / السويدية)",
      "● الحفظ المؤقت لمعلومات سلة التسوق",
      "● إدارة عرض شريط الموافقة على ملفات تعريف الارتباط",
      "إذا اخترت «رفض» في شريط الموافقة على ملفات تعريف الارتباط الذي يظهر عند زيارتك الأولى، فلن يتم تعيين ملفات تعريف الارتباط الخاصة بالتحليل. يمكنك أيضًا تعطيل ملفات تعريف الارتباط من إعدادات المتصفح، لكن بعض الميزات قد لا تعمل بشكل صحيح.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "يستخدم هذا الموقع خدمة Google Analytics التي تقدمها Google LLC. تستخدم Google Analytics ملفات تعريف الارتباط لجمع بيانات الزيارات، لكنها لا تجمع معلومات يمكن أن تحدد هوية الأفراد.",
      "تُرسل البيانات المجموعة إلى خوادم Google وتُحفظ فيها، وتُعامل وفقًا لسياسة خصوصية Google.",
      "لرفض جمع البيانات، يرجى استخدام إضافة المتصفح لإلغاء الاشتراك في Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "سياسة خصوصية Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. تقديم المعلومات إلى أطراف ثالثة", body: [
      "لا يقدم هذا الموقع المعلومات الشخصية للمستخدمين إلى أطراف ثالثة إلا في الحالات التالية:",
      "● عند وجود موافقة المستخدم نفسه",
      "● عندما يكون الإفصاح مطلوبًا بموجب القانون",
      "● عند التقديم إلى جهات متعاقدة لازمة لتقديم الخدمة (شركات الشحن، خدمات الدفع مثل Stripe وغيرها). لا يجوز لهذه الجهات استخدام المعلومات الشخصية الخاصة بهذا الموقع لأغراض أخرى.",
      "الخدمات الخارجية الرئيسية التي يستخدمها هذا الموقع حاليًا:",
      "  ・Supabase (قاعدة البيانات والمصادقة) / Vercel (الاستضافة) / Stripe (الدفع) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. الأمان", body: [
      "يتخذ هذا الموقع تدابير أمنية تقنية وتنظيمية مناسبة لمنع الوصول غير المصرح به إلى المعلومات الشخصية أو فقدانها أو إتلافها أو تغييرها أو تسريبها.",
      "・جميع الاتصالات محمية عبر HTTPS (تشفير TLS).",
      "・تُدار ميزات المصادقة بواسطة Supabase Auth.",
      "・تُعالج معلومات الدفع بواسطة Stripe ولا تُحفظ في قاعدة بيانات هذا الموقع.",
      "ومع ذلك، لا يمكن ضمان الأمان الكامل لنقل المعلومات عبر الإنترنت.",
    ]},
    { id: "s7", title: "7. الروابط الخارجية", body: [
      "يحتوي هذا الموقع على روابط لخدمات خارجية مثل Instagram وX (Twitter) وYouTube وTikTok وTumblr وBluesky وnote وThreads وLINE وGitHub وSuzuri وغيرها.",
      "لا يتحمل هذا الموقع المسؤولية عن كيفية تعامل تلك الخدمات مع المعلومات الشخصية. يرجى مراجعة سياسة الخصوصية الخاصة بكل خدمة.",
    ]},
    { id: "s8", title: "8. خصوصية القاصرين", body: [
      "لا يجمع هذا الموقع عن قصد معلومات شخصية عن الأطفال دون سن 13 عامًا. إذا أرسل طفل دون سن 13 عامًا معلومات شخصية عبر نموذج الاستفسار، فسيتم حذفها بسرعة بعد التحقق.",
    ]},
    { id: "s9", title: "9. حقوق المستخدم", body: [
      "يمكنك ممارسة الحقوق التالية فيما يتعلق بالمعلومات الشخصية التي قدمتها إلى هذا الموقع:",
      "● طلب الإفصاح والاطلاع",
      "● طلب التصحيح أو الإضافة أو الحذف",
      "● طلب إيقاف الاستخدام أو الحذف",
      "يرجى التواصل عبر نموذج الاستفسار في الموقع لتقديم الطلبات. سنرد بعد التحقق من الهوية وفي حدود ما يسمح به القانون.",
    ]},
    { id: "s10", title: "10. الاستفسارات", body: [
      "لأي أسئلة حول هذه السياسة أو طلبات الإفصاح عن المعلومات الشخصية أو تصحيحها أو حذفها، يرجى التواصل عبر نموذج الاستفسار في الموقع.",
      "سنرد بعد التحقق من الهوية، إلا في الحالات التي تتطلبها الالتزامات القانونية.",
    ]},
    { id: "s11", title: "11. تغييرات السياسة", body: [
      "قد تُعدَّل هذه السياسة حسب الحاجة. في حال إجراء تغييرات مهمة، سيتم الإعلان عنها في هذه الصفحة.",
      "تُنشر أحدث سياسة خصوصية دائمًا في هذه الصفحة.",
    ]},
  ],
}

const ru = {
  lang: "ru" as const,
  title: "Политика конфиденциальности и политика использования cookie",
  updated: "Последнее обновление: 17 июля 2026 г.",
  intro: 'rt18_formula1 («Сайт») стремится защищать вашу конфиденциальность. Настоящая политика объясняет, как мы собираем, используем и обрабатываем информацию при использовании вами этого сайта.',
  tocTitle: "Содержание",
  switchLabel: "Русский",
  backHome: "← На главную",
  contact: "Связаться →",
  sections: [
    { id: "s1", title: "1. Собираемая информация", body: [
      "Мы можем собирать следующую информацию:",
      "● Журналы доступа (IP-адрес, тип браузера, посещённые страницы, URL источника перехода, информация об устройстве): собираются анонимно через Google Analytics.",
      "● Формы обратной связи и заказов: имя, адрес электронной почты и отправленное вами содержание.",
      "● Покупки в магазине: имя получателя, адрес доставки, адрес электронной почты и детали заказа. Платёжная информация обрабатывается Stripe и никогда не хранится на наших серверах.",
      "● Файлы cookie и локальное хранилище: используются для сохранения языковых настроек, содержимого корзины и состояния согласия на использование cookie.",
    ]},
    { id: "s2", title: "2. Как мы используем вашу информацию", body: [
      "Собранная информация используется исключительно для:",
      "● Предоставление, поддержка и улучшение услуг",
      "● Ответы на обращения и запросы",
      "● Обработка заказов и организация доставки",
      "● Анализ трафика сайта и улучшение контента",
      "● Соблюдение юридических обязательств",
    ]},
    { id: "s3", title: "3. Файлы cookie", body: [
      "Мы используем файлы cookie и локальное хранилище для:",
      "● Google Analytics для анализа посещаемости (см. раздел 4)",
      "● Сохранение языковых настроек (японский / английский / упрощённый китайский / испанский / французский / немецкий / итальянский / португальский / нидерландский / корейский / арабский / русский / турецкий / польский / шведский)",
      "● Временное хранение содержимого корзины",
      "● Управление баннером согласия на использование cookie",
      'Если вы отклоните согласие в баннере cookie, аналитические cookie не будут устанавливаться. Вы также можете отключить cookie в настройках браузера, однако некоторые функции могут работать некорректно.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Этот сайт использует Google Analytics от Google LLC. Сервис анонимно собирает данные с помощью cookie и не идентифицирует отдельных пользователей.",
      "Данные отправляются на серверы Google и обрабатываются в соответствии с Политикой конфиденциальности Google.",
      "Отказ от отслеживания: https://tools.google.com/dlpage/gaoptout",
      "Политика конфиденциальности Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Передача третьим лицам", body: [
      "Мы не передаём вашу личную информацию третьим лицам, за исключением случаев:",
      "● С вашего явного согласия",
      "● Когда это требуется по закону",
      "● Поставщикам услуг, необходимым для работы сайта (службы доставки, Stripe и т. д.).",
      "Основные сторонние сервисы: Supabase (база данных и авторизация) / Vercel (хостинг) / Stripe (платежи) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Безопасность", body: [
      "Мы применяем надлежащие меры безопасности для защиты личной информации.",
      "· Все соединения используют HTTPS (шифрование TLS).",
      "· Авторизация управляется через Supabase Auth.",
      "· Платёжная информация обрабатывается Stripe и никогда не хранится в нашей базе данных.",
      "Однако мы не можем гарантировать полную безопасность в интернете.",
    ]},
    { id: "s7", title: "7. Внешние ссылки", body: [
      "Этот сайт содержит ссылки на Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub и Suzuri.",
      "Мы не несём ответственности за их политику конфиденциальности. Ознакомьтесь с политикой конфиденциальности каждого сервиса.",
    ]},
    { id: "s8", title: "8. Конфиденциальность детей", body: [
      "Мы сознательно не собираем личную информацию детей младше 13 лет. Если мы узнаем, что ребёнок младше 13 лет отправил информацию через наши формы, мы незамедлительно её удалим.",
    ]},
    { id: "s9", title: "9. Ваши права", body: [
      "Вы можете запросить:",
      "● Доступ и подтверждение",
      "● Исправление, дополнение или удаление",
      "● Приостановка использования или удаление",
      "Свяжитесь с нами через форму обратной связи. Мы ответим после подтверждения вашей личности.",
    ]},
    { id: "s10", title: "10. Контакты", body: [
      "По вопросам или запросам, касающимся вашей личной информации, воспользуйтесь формой обратной связи на сайте.",
      "Мы ответим после подтверждения вашей личности, за исключением случаев, предусмотренных законом.",
    ]},
    { id: "s11", title: "11. Изменения настоящей политики", body: [
      "Настоящая политика может пересматриваться по мере необходимости. О существенных изменениях будет объявлено на этой странице.",
      "Актуальная версия всегда доступна на этой странице.",
    ]},
  ],
};


const tr = {
  lang: "tr" as const,
  title: "Gizlilik Politikası ve Çerez Politikası",
  updated: "Son güncelleme: 17 Temmuz 2026",
  intro: 'rt18_formula1 ("Site"), gizliliğinizi korumayı taahhüt eder. Bu politika, bu Siteyi kullandığınızda bilgileri nasıl topladığımızı, kullandığımızı ve yönettiğimizi açıklar.',
  tocTitle: "İçindekiler",
  switchLabel: "Türkçe",
  backHome: "← Ana Sayfaya Dön",
  contact: "İletişim →",
  sections: [
    { id: "s1", title: "1. Topladığımız Bilgiler", body: [
      "Aşağıdaki bilgileri toplayabiliriz:",
      "● Erişim günlükleri (IP adresi, tarayıcı türü, ziyaret edilen sayfalar, yönlendiren URL, cihaz bilgisi): Google Analytics aracılığıyla anonim olarak toplanır.",
      "● İletişim / sipariş formları: ad, e-posta adresi ve gönderdiğiniz içerik.",
      "● Mağaza satın alımları: teslimat adı, adres, e-posta ve sipariş ayrıntıları. Ödeme bilgileri Stripe tarafından işlenir ve sunucularımızda asla saklanmaz.",
      "● Çerezler ve yerel depolama: dil tercihini, sepet içeriğini ve çerez onayı durumunu saklamak için kullanılır.",
    ]},
    { id: "s2", title: "2. Bilgilerinizi Nasıl Kullanırız", body: [
      "Toplanan bilgiler yalnızca şu amaçlarla kullanılır:",
      "● Hizmetleri sunmak, sürdürmek ve iyileştirmek",
      "● Başvurulara ve isteklere yanıt vermek",
      "● Siparişleri işlemek ve teslimatı düzenlemek",
      "● Site trafiğini analiz etmek ve içeriği iyileştirmek",
      "● Yasal yükümlülüklere uymak",
    ]},
    { id: "s3", title: "3. Çerezler", body: [
      "Çerezleri ve yerel depolamayı şu amaçlarla kullanırız:",
      "● Erişim analizi için Google Analytics (bkz. Bölüm 4)",
      "● Dil tercihlerini saklama (Japonca / İngilizce / Basitleştirilmiş Çince / İspanyolca / Fransızca / Almanca / İtalyanca / Portekizce / Hollandaca / Korece / Arapça / Rusça / Türkçe / Lehçe / İsveççe)",
      "● Alışveriş sepeti içeriğini geçici olarak saklama",
      "● Çerez onayı bannerını yönetme",
      'Çerez onayı bannerında reddederseniz analiz çerezleri ayarlanmaz. Çerezleri tarayıcı ayarlarından da devre dışı bırakabilirsiniz; ancak bazı özellikler doğru çalışmayabilir.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Bu Site, Google LLC tarafından sunulan Google Analytics'i kullanır. Çerezler aracılığıyla anonim olarak veri toplar ve bireyleri tanımlamaz.",
      "Veriler Google sunucularına gönderilir ve Google'ın Gizlilik Politikasına göre işlenir.",
      "Vazgeçmek için: https://tools.google.com/dlpage/gaoptout",
      "Google Gizlilik Politikası: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Üçüncü Kişilerle Paylaşım", body: [
      "Kişisel bilgilerinizi şu durumlar dışında paylaşmayız:",
      "● Açık onayınızla",
      "● Yasa gerektirdiğinde",
      "● Siteyi işletmek için gerekli hizmet sağlayıcılarla (kargo şirketleri, Stripe vb.).",
      "Başlıca üçüncü taraf hizmetler: Supabase (veritabanı ve kimlik doğrulama) / Vercel (barındırma) / Stripe (ödemeler) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Güvenlik", body: [
      "Kişisel bilgileri korumak için uygun güvenlik önlemleri uygularız.",
      "· Tüm iletişim HTTPS (TLS şifrelemesi) kullanır.",
      "· Kimlik doğrulama Supabase Auth tarafından yönetilir.",
      "· Ödeme bilgileri Stripe tarafından işlenir ve veritabanımızda asla saklanmaz.",
      "Ancak internet üzerinden tam güvenlik garanti edemeyiz.",
    ]},
    { id: "s7", title: "7. Dış Bağlantılar", body: [
      "Bu Site; Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub ve Suzuri bağlantıları içerir.",
      "Onların gizlilik uygulamalarından sorumlu değiliz. Lütfen her hizmetin gizlilik politikasını inceleyin.",
    ]},
    { id: "s8", title: "8. Çocukların Gizliliği", body: [
      "13 yaşın altındaki çocuklardan bilerek kişisel bilgi toplamayız. 13 yaşın altındaki bir çocuğun formlarımız aracılığıyla bilgi gönderdiğini öğrenirsek, bu bilgiyi derhal sileriz.",
    ]},
    { id: "s9", title: "9. Haklarınız", body: [
      "Şunları talep edebilirsiniz:",
      "● Erişim ve onay",
      "● Düzeltme, ekleme veya silme",
      "● Kullanımın durdurulması veya silme",
      "İletişim formundan bize ulaşın. Kimliğinizi doğruladıktan sonra yanıt vereceğiz.",
    ]},
    { id: "s10", title: "10. İletişim", body: [
      "Kişisel bilgilerinizle ilgili sorularınız veya talepleriniz için lütfen sitedeki iletişim formunu kullanın.",
      "Yasanın gerektirdiği durumlar dışında kimliğinizi doğruladıktan sonra yanıt vereceğiz.",
    ]},
    { id: "s11", title: "11. Bu Politikadaki Değişiklikler", body: [
      "Bu politika gerektiğinde gözden geçirilebilir. Önemli değişiklikler bu sayfada duyurulacaktır.",
      "Güncel sürüm her zaman bu sayfada bulunur.",
    ]},
  ],
};


const pl = {
  lang: "pl" as const,
  title: "Polityka prywatności i polityka plików cookie",
  updated: "Ostatnia aktualizacja: 17 lipca 2026",
  intro: 'rt18_formula1 („Strona") zobowiązuje się chronić Twoją prywatność. Niniejsza polityka wyjaśnia, w jaki sposób zbieramy, wykorzystujemy i zarządzamy informacjami podczas korzystania z tej Strony.',
  tocTitle: "Spis treści",
  switchLabel: "Polski",
  backHome: "← Wróć na stronę główną",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Informacje, które zbieramy", body: [
      "Możemy zbierać następujące informacje:",
      "● Dzienniki dostępu (adres IP, typ przeglądarki, odwiedzone strony, adres URL strony odsyłającej, informacje o urządzeniu): zbierane anonimowo za pomocą Google Analytics.",
      "● Formularze kontaktowe / zamówień: imię i nazwisko, adres e-mail oraz treść, którą przesyłasz.",
      "● Zakupy w sklepie: imię i nazwisko odbiorcy, adres, adres e-mail oraz szczegóły zamówienia. Dane dotyczące płatności są przetwarzane przez Stripe i nigdy nie są przechowywane na naszych serwerach.",
      "● Pliki cookie i pamięć lokalna: służą do przechowywania preferencji językowych, zawartości koszyka oraz stanu zgody na pliki cookie.",
    ]},
    { id: "s2", title: "2. Jak wykorzystujemy Twoje informacje", body: [
      "Zebrane informacje są wykorzystywane wyłącznie do:",
      "● Świadczenia, utrzymywania i ulepszania usług",
      "● Odpowiadania na zapytania i prośby",
      "● Realizacji zamówień i organizowania dostawy",
      "● Analizy ruchu na stronie i ulepszania treści",
      "● Wywiązywania się z obowiązków prawnych",
    ]},
    { id: "s3", title: "3. Pliki cookie", body: [
      "Używamy plików cookie i pamięci lokalnej do:",
      "● Google Analytics do analizy dostępu (zob. sekcja 4)",
      "● Zapisywania preferencji językowych (japoński / angielski / chiński uproszczony / hiszpański / francuski / niemiecki / włoski / portugalski / niderlandzki / koreański / arabski / rosyjski / turecki / polski / szwedzki)",
      "● Tymczasowego przechowywania zawartości koszyka",
      "● Zarządzania banerem zgody na pliki cookie",
      'Jeśli odrzucisz pliki cookie w banerze zgody, analityczne pliki cookie nie zostaną ustawione. Możesz również wyłączyć pliki cookie w ustawieniach przeglądarki, choć niektóre funkcje mogą nie działać prawidłowo.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Ta Strona korzysta z Google Analytics firmy Google LLC. Zbiera dane anonimowo za pomocą plików cookie i nie identyfikuje osób.",
      "Dane są wysyłane na serwery Google i obsługiwane zgodnie z Polityką prywatności Google.",
      "Aby zrezygnować: https://tools.google.com/dlpage/gaoptout",
      "Polityka prywatności Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Udostępnianie osobom trzecim", body: [
      "Nie udostępniamy Twoich danych osobowych, z wyjątkiem:",
      "● Za Twoją wyraźną zgodą",
      "● Gdy wymaga tego prawo",
      "● Dostawcom usług niezbędnym do działania Strony (firmy przewozowe, Stripe itp.).",
      "Główne usługi zewnętrzne: Supabase (baza danych i uwierzytelnianie) / Vercel (hosting) / Stripe (płatności) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Bezpieczeństwo", body: [
      "Wdrażamy odpowiednie środki bezpieczeństwa w celu ochrony danych osobowych.",
      "· Cała komunikacja odbywa się przez HTTPS (szyfrowanie TLS).",
      "· Uwierzytelnianie jest zarządzane przez Supabase Auth.",
      "· Dane dotyczące płatności są przetwarzane przez Stripe i nigdy nie są przechowywane w naszej bazie danych.",
      "Nie możemy jednak zagwarantować pełnego bezpieczeństwa w internecie.",
    ]},
    { id: "s7", title: "7. Linki zewnętrzne", body: [
      "Ta Strona zawiera linki do serwisów Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub i Suzuri.",
      "Nie ponosimy odpowiedzialności za ich praktyki dotyczące prywatności. Zapoznaj się z polityką prywatności każdej usługi.",
    ]},
    { id: "s8", title: "8. Prywatność dzieci", body: [
      "Nie zbieramy świadomie danych osobowych dzieci poniżej 13. roku życia. Jeśli dowiemy się, że dziecko poniżej 13. roku życia przesłało informacje za pośrednictwem naszych formularzy, niezwłocznie je usuniemy.",
    ]},
    { id: "s9", title: "9. Twoje prawa", body: [
      "Możesz poprosić o:",
      "● Dostęp i potwierdzenie",
      "● Sprostowanie, uzupełnienie lub usunięcie",
      "● Wstrzymanie wykorzystywania lub wymazanie",
      "Skontaktuj się z nami za pośrednictwem formularza kontaktowego. Odpowiemy po zweryfikowaniu Twojej tożsamości.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "W przypadku pytań lub próśb dotyczących Twoich danych osobowych skorzystaj z formularza kontaktowego na Stronie.",
      "Odpowiemy po zweryfikowaniu Twojej tożsamości, z wyjątkiem sytuacji wymaganych przez prawo.",
    ]},
    { id: "s11", title: "11. Zmiany niniejszej polityki", body: [
      "Niniejsza polityka może być w razie potrzeby zmieniana. Istotne zmiany zostaną ogłoszone na tej stronie.",
      "Aktualna wersja jest zawsze dostępna na tej stronie.",
    ]},
  ],
};

const sv = {
  lang: "sv" as const,
  title: "Integritetspolicy och cookiepolicy",
  updated: "Senast uppdaterad: 17 juli 2026",
  intro: 'rt18_formula1 ("Webbplatsen") värnar om din integritet. Denna policy förklarar hur vi samlar in, använder och hanterar information när du använder Webbplatsen.',
  tocTitle: "Innehållsförteckning",
  switchLabel: "Svenska",
  backHome: "← Tillbaka till startsidan",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Information vi samlar in", body: [
      "Vi kan samla in följande information:",
      "● Åtkomstloggar (IP-adress, webbläsartyp, besökta sidor, hänvisande URL, enhetsinformation): samlas in anonymt med Google Analytics.",
      "● Kontakt-/beställningsformulär: namn, e-postadress och innehållet du skickar.",
      "● Köp i butiken: mottagarens namn, adress, e-postadress och beställningsdetaljer. Betalningsuppgifter hanteras av Stripe och lagras aldrig på våra servrar.",
      "● Cookies och lokal lagring: används för att lagra språkinställningar, kundvagnens innehåll och cookie-samtycke.",
    ]},
    { id: "s2", title: "2. Hur vi använder din information", body: [
      "Den insamlade informationen används endast för att:",
      "● Tillhandahålla, underhålla och förbättra tjänsterna",
      "● Svara på förfrågningar och önskemål",
      "● Behandla beställningar och ordna leverans",
      "● Analysera webbplatstrafik och förbättra innehållet",
      "● Uppfylla rättsliga skyldigheter",
    ]},
    { id: "s3", title: "3. Cookies", body: [
      "Vi använder cookies och lokal lagring för att:",
      "● Använda Google Analytics för åtkomstanalys (se avsnitt 4)",
      "● Spara språkinställningar (japanska / engelska / förenklad kinesiska / spanska / franska / tyska / italienska / portugisiska / nederländska / koreanska / arabiska / ryska / turkiska / polska / svenska)",
      "● Tillfälligt lagra kundvagnens innehåll",
      "● Hantera cookie-samtyckesbannern",
      'Om du avvisar cookies i samtyckesbannern sätts inga analyscookies. Du kan också inaktivera cookies i webbläsarens inställningar, men vissa funktioner kanske inte fungerar korrekt.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Denna webbplats använder Google Analytics från Google LLC. Det samlar in data anonymt med cookies och identifierar inte individer.",
      "Data skickas till Googles servrar och hanteras enligt Googles integritetspolicy.",
      "För att välja bort: https://tools.google.com/dlpage/gaoptout",
      "Googles integritetspolicy: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Delning med tredje part", body: [
      "Vi delar inte dina personuppgifter, förutom:",
      "● Med ditt uttryckliga samtycke",
      "● När det krävs enligt lag",
      "● Till tjänsteleverantörer som är nödvändiga för Webbplatsens drift (fraktbolag, Stripe med flera).",
      "Huvudsakliga externa tjänster: Supabase (databas och autentisering) / Vercel (hosting) / Stripe (betalningar) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Säkerhet", body: [
      "Vi vidtar lämpliga säkerhetsåtgärder för att skydda personuppgifter.",
      "· All kommunikation sker via HTTPS (TLS-kryptering).",
      "· Autentisering hanteras av Supabase Auth.",
      "· Betalningsuppgifter hanteras av Stripe och lagras aldrig i vår databas.",
      "Vi kan dock inte garantera fullständig säkerhet på internet.",
    ]},
    { id: "s7", title: "7. Externa länkar", body: [
      "Denna webbplats innehåller länkar till Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub och Suzuri.",
      "Vi ansvarar inte för deras integritetspraxis. Se respektive tjänsts integritetspolicy.",
    ]},
    { id: "s8", title: "8. Barns integritet", body: [
      "Vi samlar inte medvetet in personuppgifter från barn under 13 år. Om vi får veta att ett barn under 13 år har skickat information via våra formulär raderar vi den omedelbart.",
    ]},
    { id: "s9", title: "9. Dina rättigheter", body: [
      "Du kan begära:",
      "● Åtkomst och bekräftelse",
      "● Rättelse, komplettering eller radering",
      "● Upphörande av användning eller utplåning",
      "Kontakta oss via kontaktformuläret. Vi svarar efter att ha verifierat din identitet.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "För frågor eller förfrågningar om dina personuppgifter, använd kontaktformuläret på Webbplatsen.",
      "Vi svarar efter att ha verifierat din identitet, utom när lagen kräver annat.",
    ]},
    { id: "s11", title: "11. Ändringar av denna policy", body: [
      "Denna policy kan ändras vid behov. Väsentliga ändringar meddelas på denna sida.",
      "Den aktuella versionen finns alltid tillgänglig på denna sida.",
    ]},
  ],
};
const da = {
  lang: "da" as const,
  title: "Privatlivs- og cookiepolitik",
  updated: "Senest opdateret: 17. juli 2026",
  intro: 'rt18_formula1 ("hjemmesiden") værner om dit privatliv. Denne politik forklarer, hvordan vi indsamler, bruger og håndterer oplysninger, når du bruger hjemmesiden.',
  tocTitle: "Indholdsfortegnelse",
  switchLabel: "Dansk",
  backHome: "← Tilbage til forsiden",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Oplysninger, vi indsamler", body: [
      "Vi kan indsamle følgende oplysninger:",
      "● Adgangslogs (IP-adresse, browsertype, besøgte sider, henvisende URL, enhedsoplysninger): indsamles anonymt med Google Analytics.",
      "● Kontakt-/bestillingsformular: navn, e-mailadresse og det indhold, du sender.",
      "● Køb i butikken: modtagerens navn, adresse, e-mailadresse og bestillingsdetaljer. Betalingsoplysninger håndteres af Stripe og lagres aldrig på vores servere.",
      "● Cookies og lokal lagring: bruges til at lagre sprogindstillinger, indkøbskurvens indhold og cookiesamtykke.",
    ]},
    { id: "s2", title: "2. Hvordan vi bruger dine oplysninger", body: [
      "De indsamlede oplysninger bruges kun til at:",
      "● Levere, vedligeholde og forbedre tjenesterne",
      "● Besvare forespørgsler og ønsker",
      "● Behandle bestillinger og arrangere levering",
      "● Analysere hjemmesidetrafik og forbedre indholdet",
      "● Opfylde juridiske forpligtelser",
    ]},
    { id: "s3", title: "3. Cookies", body: [
      "Vi bruger cookies og lokal lagring til at:",
      "● Bruge Google Analytics til adgangsanalyse (se afsnit 4)",
      "● Gemme sprogindstillinger (japansk / engelsk / forenklet kinesisk / spansk / fransk / tysk / italiensk / portugisisk / nederlandsk / koreansk / arabisk / russisk / tyrkisk / polsk / svensk / dansk)",
      "● Midlertidigt lagre indkøbskurvens indhold",
      "● Håndtere cookiesamtykkebanneret",
      'Hvis du afviser cookies i samtykkebanneret, sættes der ingen analysecookies. Du kan også deaktivere cookies i browserens indstillinger, men nogle funktioner virker muligvis ikke korrekt.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Denne hjemmeside bruger Google Analytics fra Google LLC. Det indsamler data anonymt med cookies og identificerer ikke enkeltpersoner.",
      "Data sendes til Googles servere og håndteres i overensstemmelse med Googles privatlivspolitik.",
      "For at fravælge: https://tools.google.com/dlpage/gaoptout",
      "Googles privatlivspolitik: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Deling med tredjeparter", body: [
      "Vi deler ikke dine personoplysninger, undtagen:",
      "● Med dit udtrykkelige samtykke",
      "● Når det kræves i henhold til loven",
      "● Til tjenesteudbydere, der er nødvendige for hjemmesidens drift (fragtfirmaer, Stripe med flere).",
      "Vigtigste eksterne tjenester: Supabase (database og godkendelse) / Vercel (hosting) / Stripe (betalinger) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sikkerhed", body: [
      "Vi træffer passende sikkerhedsforanstaltninger for at beskytte personoplysninger.",
      "· Al kommunikation sker via HTTPS (TLS-kryptering).",
      "· Godkendelse håndteres af Supabase Auth.",
      "· Betalingsoplysninger håndteres af Stripe og lagres aldrig i vores database.",
      "Vi kan dog ikke garantere fuldstændig sikkerhed på internettet.",
    ]},
    { id: "s7", title: "7. Eksterne links", body: [
      "Denne hjemmeside indeholder links til Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub og Suzuri.",
      "Vi er ikke ansvarlige for deres privatlivspraksis. Se den pågældende tjenestes privatlivspolitik.",
    ]},
    { id: "s8", title: "8. Børns privatliv", body: [
      "Vi indsamler ikke bevidst personoplysninger fra børn under 13 år. Hvis vi får at vide, at et barn under 13 år har sendt oplysninger via vores formularer, sletter vi dem straks.",
    ]},
    { id: "s9", title: "9. Dine rettigheder", body: [
      "Du kan anmode om:",
      "● Adgang og bekræftelse",
      "● Rettelse, supplering eller sletning",
      "● Ophør af brug eller sletning",
      "Kontakt os via kontaktformularen. Vi svarer, efter at vi har verificeret din identitet.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "Ved spørgsmål eller forespørgsler om dine personoplysninger skal du bruge kontaktformularen på hjemmesiden.",
      "Vi svarer, efter at vi har verificeret din identitet, undtagen når loven kræver andet.",
    ]},
    { id: "s11", title: "11. Ændringer af denne politik", body: [
      "Denne politik kan ændres efter behov. Væsentlige ændringer meddeles på denne side.",
      "Den aktuelle version er altid tilgængelig på denne side.",
    ]},
  ],
};

const fi = {
  lang: "fi" as const,
  title: "Tietosuoja- ja evästekäytäntö",
  updated: "Viimeksi päivitetty: 17. heinäkuuta 2026",
  intro: 'rt18_formula1 ("verkkosivusto") kunnioittaa yksityisyyttäsi. Tässä käytännössä selitetään, miten keräämme, käytämme ja käsittelemme tietoja, kun käytät verkkosivustoa.',
  tocTitle: "Sisällysluettelo",
  switchLabel: "Suomi",
  backHome: "← Takaisin etusivulle",
  contact: "Yhteystiedot →",
  sections: [
    { id: "s1", title: "1. Keräämämme tiedot", body: [
      "Voimme kerätä seuraavia tietoja:",
      "● Käyttölokit (IP-osoite, selaimen tyyppi, vieraillut sivut, viittaava URL, laitetiedot): kerätään anonyymisti Google Analyticsin avulla.",
      "● Yhteydenotto-/tilauslomake: nimi, sähköpostiosoite ja lähettämäsi sisältö.",
      "● Ostokset kaupassa: vastaanottajan nimi, osoite, sähköpostiosoite ja tilauksen tiedot. Maksutietoja käsittelee Stripe, eikä niitä koskaan tallenneta palvelimillemme.",
      "● Evästeet ja paikallinen tallennustila: käytetään kieliasetusten, ostoskorin sisällön ja evästesuostumuksen tallentamiseen.",
    ]},
    { id: "s2", title: "2. Miten käytämme tietojasi", body: [
      "Kerättyjä tietoja käytetään vain seuraaviin tarkoituksiin:",
      "● Palveluiden tarjoaminen, ylläpito ja parantaminen",
      "● Tiedusteluihin ja toiveisiin vastaaminen",
      "● Tilausten käsittely ja toimituksen järjestäminen",
      "● Verkkosivuston liikenteen analysointi ja sisällön parantaminen",
      "● Lakisääteisten velvoitteiden täyttäminen",
    ]},
    { id: "s3", title: "3. Evästeet", body: [
      "Käytämme evästeitä ja paikallista tallennustilaa seuraaviin tarkoituksiin:",
      "● Google Analyticsin käyttö kävijäanalyysiin (katso kohta 4)",
      "● Kieliasetusten tallentaminen (japani / englanti / yksinkertaistettu kiina / espanja / ranska / saksa / italia / portugali / hollanti / korea / arabia / venäjä / turkki / puola / ruotsi / tanska / suomi)",
      "● Ostoskorin sisällön väliaikainen tallentaminen",
      "● Evästesuostumuspalkin hallinta",
      'Jos hylkäät evästeet suostumuspalkissa, analytiikkaevästeitä ei aseteta. Voit myös poistaa evästeet käytöstä selaimen asetuksissa, mutta jotkin toiminnot eivät välttämättä toimi oikein.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Tämä verkkosivusto käyttää Google LLC:n Google Analyticsia. Se kerää tietoja anonyymisti evästeiden avulla eikä tunnista yksittäisiä henkilöitä.",
      "Tiedot lähetetään Googlen palvelimille ja niitä käsitellään Googlen tietosuojakäytännön mukaisesti.",
      "Kieltäytyminen: https://tools.google.com/dlpage/gaoptout",
      "Googlen tietosuojakäytäntö: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Jakaminen kolmansille osapuolille", body: [
      "Emme jaa henkilötietojasi paitsi:",
      "● Nimenomaisella suostumuksellasi",
      "● Kun laki sitä edellyttää",
      "● Verkkosivuston toimintaan tarvittaville palveluntarjoajille (kuljetusyritykset, Stripe ja muut).",
      "Tärkeimmät ulkoiset palvelut: Supabase (tietokanta ja tunnistautuminen) / Vercel (hosting) / Stripe (maksut) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Tietoturva", body: [
      "Ryhdymme asianmukaisiin tietoturvatoimenpiteisiin henkilötietojen suojaamiseksi.",
      "· Kaikki viestintä tapahtuu HTTPS:n kautta (TLS-salaus).",
      "· Tunnistautumista hallinnoi Supabase Auth.",
      "· Maksutietoja käsittelee Stripe, eikä niitä koskaan tallenneta tietokantaamme.",
      "Emme kuitenkaan voi taata täydellistä turvallisuutta internetissä.",
    ]},
    { id: "s7", title: "7. Ulkoiset linkit", body: [
      "Tämä verkkosivusto sisältää linkkejä Instagramiin, X:ään (Twitter), YouTubeen, TikTokiin, Tumblriin, Blueskyyn, noteen, Threadsiin, LINEen, GitHubiin ja Suzuriin.",
      "Emme ole vastuussa niiden tietosuojakäytännöistä. Tutustu kunkin palvelun tietosuojakäytäntöön.",
    ]},
    { id: "s8", title: "8. Lasten yksityisyys", body: [
      "Emme tietoisesti kerää henkilötietoja alle 13-vuotiailta lapsilta. Jos saamme tietää, että alle 13-vuotias lapsi on lähettänyt tietoja lomakkeidemme kautta, poistamme ne välittömästi.",
    ]},
    { id: "s9", title: "9. Oikeutesi", body: [
      "Voit pyytää:",
      "● Pääsyä tietoihin ja niiden vahvistamista",
      "● Korjaamista, täydentämistä tai poistamista",
      "● Käytön lopettamista tai poistamista",
      "Ota meihin yhteyttä yhteydenottolomakkeen kautta. Vastaamme henkilöllisyytesi vahvistamisen jälkeen.",
    ]},
    { id: "s10", title: "10. Yhteystiedot", body: [
      "Jos sinulla on kysyttävää tai tiedusteluja henkilötiedoistasi, käytä verkkosivuston yhteydenottolomaketta.",
      "Vastaamme henkilöllisyytesi vahvistamisen jälkeen, ellei laki toisin edellytä.",
    ]},
    { id: "s11", title: "11. Muutokset tähän käytäntöön", body: [
      "Tätä käytäntöä voidaan muuttaa tarpeen mukaan. Merkittävistä muutoksista ilmoitetaan tällä sivulla.",
      "Voimassa oleva versio on aina saatavilla tällä sivulla.",
    ]},
  ],
};

const no = {
  lang: "no" as const,
  title: "Personvern- og cookie-erklæring",
  updated: "Sist oppdatert: 17. juli 2026",
  intro: 'rt18_formula1 ("nettstedet") er opptatt av å beskytte personvernet ditt. Denne erklæringen forklarer hvordan vi samler inn, bruker og håndterer informasjon når du bruker nettstedet.',
  tocTitle: "Innholdsfortegnelse",
  switchLabel: "Norsk",
  backHome: "← Tilbake til forsiden",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Informasjon vi samler inn", body: [
      "Vi kan samle inn følgende informasjon:",
      "● Tilgangslogger (IP-adresse, nettlesertype, besøkte sider, henvisende URL, enhetsinformasjon): samles inn anonymt via Google Analytics.",
      "● Kontakt-/bestillingsskjemaer: navn, e-postadresse og innholdet du sender inn.",
      "● Kjøp i butikken: mottakerens navn, adresse, e-postadresse og bestillingsdetaljer. Betalingsinformasjon behandles av Stripe og lagres aldri på serverne våre.",
      "● Cookies og lokal lagring: brukes til å lagre språkinnstillinger, innholdet i handlevognen og status for cookiesamtykke.",
    ]},
    { id: "s2", title: "2. Hvordan vi bruker informasjonen din", body: [
      "Innsamlet informasjon brukes kun til å:",
      "● Levere, vedlikeholde og forbedre tjenestene",
      "● Svare på henvendelser og forespørsler",
      "● Behandle bestillinger og ordne levering",
      "● Analysere nettstedstrafikk og forbedre innholdet",
      "● Oppfylle juridiske forpliktelser",
    ]},
    { id: "s3", title: "3. Cookies", body: [
      "Vi bruker cookies og lokal lagring til å:",
      "● Bruke Google Analytics til tilgangsanalyse (se avsnitt 4)",
      "● Lagre språkinnstillinger (japansk / engelsk / forenklet kinesisk / spansk / fransk / tysk / italiensk / portugisisk / nederlandsk / koreansk / arabisk / russisk / tyrkisk / polsk / svensk / dansk / finsk / norsk)",
      "● Midlertidig lagre innholdet i handlevognen",
      "● Håndtere banneret for cookiesamtykke",
      'Hvis du avviser cookies i samtykkebanneret, settes det ingen analysecookies. Du kan også deaktivere cookies i nettleserinnstillingene, men noen funksjoner fungerer muligens ikke som de skal.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Dette nettstedet bruker Google Analytics fra Google LLC. Det samler inn data anonymt via cookies og identifiserer ikke enkeltpersoner.",
      "Data sendes til Googles servere og håndteres i samsvar med Googles personvernerklæring.",
      "For å melde deg av: https://tools.google.com/dlpage/gaoptout",
      "Googles personvernerklæring: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Deling med tredjeparter", body: [
      "Vi deler ikke personopplysningene dine, unntatt:",
      "● Med ditt uttrykkelige samtykke",
      "● Når det kreves i henhold til loven",
      "● Til tjenesteleverandører som er nødvendige for driften av nettstedet (transportører, Stripe med flere).",
      "Viktigste eksterne tjenester: Supabase (database og autentisering) / Vercel (hosting) / Stripe (betalinger) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sikkerhet", body: [
      "Vi iverksetter passende sikkerhetstiltak for å beskytte personopplysninger.",
      "· All kommunikasjon skjer via HTTPS (TLS-kryptering).",
      "· Autentisering håndteres av Supabase Auth.",
      "· Betalingsinformasjon behandles av Stripe og lagres aldri i databasen vår.",
      "Vi kan imidlertid ikke garantere fullstendig sikkerhet på internett.",
    ]},
    { id: "s7", title: "7. Eksterne lenker", body: [
      "Dette nettstedet inneholder lenker til Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub og Suzuri.",
      "Vi er ikke ansvarlige for personvernpraksisen deres. Se personvernerklæringen for den aktuelle tjenesten.",
    ]},
    { id: "s8", title: "8. Barns personvern", body: [
      "Vi samler ikke bevisst inn personopplysninger fra barn under 13 år. Hvis vi får vite at et barn under 13 år har sendt inn informasjon via skjemaene våre, sletter vi den umiddelbart.",
    ]},
    { id: "s9", title: "9. Rettighetene dine", body: [
      "Du kan be om:",
      "● Innsyn og bekreftelse",
      "● Rettelse, supplering eller sletting",
      "● Opphør av bruk eller sletting",
      "Kontakt oss via kontaktskjemaet. Vi svarer etter at vi har bekreftet identiteten din.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "Ved spørsmål eller forespørsler om personopplysningene dine, bruk kontaktskjemaet på nettstedet.",
      "Vi svarer etter at vi har bekreftet identiteten din, unntatt når loven krever noe annet.",
    ]},
    { id: "s11", title: "11. Endringer i denne erklæringen", body: [
      "Denne erklæringen kan endres etter behov. Vesentlige endringer kunngjøres på denne siden.",
      "Den gjeldende versjonen er alltid tilgjengelig på denne siden.",
    ]},
  ],
};

const hu = {
  lang: "hu" as const,
  title: "Adatvédelmi és sütinyilatkozat",
  updated: "Utolsó frissítés: 2026. július 17.",
  intro: 'Az rt18_formula1 (a „weboldal”) elkötelezett a magánéleted védelme mellett. Ez a nyilatkozat elmagyarázza, hogyan gyűjtjük, használjuk és kezeljük az információkat a weboldal használata során.',
  tocTitle: "Tartalomjegyzék",
  switchLabel: "Magyar",
  backHome: "← Vissza a főoldalra",
  contact: "Kapcsolat →",
  sections: [
    { id: "s1", title: "1. Az általunk gyűjtött információk", body: [
      "A következő információkat gyűjthetjük:",
      "● Hozzáférési naplók (IP-cím, böngésző típusa, meglátogatott oldalak, hivatkozó URL, eszközinformáció): anonim módon gyűjtjük a Google Analytics segítségével.",
      "● Kapcsolatfelvételi / rendelési űrlapok: név, e-mail-cím és az általad beküldött tartalom.",
      "● Bolti vásárlások: a címzett neve, címe, e-mail-címe és a rendelés részletei. A fizetési információkat a Stripe kezeli, és soha nem tároljuk a szervereinken.",
      "● Sütik és helyi tárolás: a nyelvi beállítások, a kosár tartalma és a süti-hozzájárulás állapotának tárolására használjuk.",
    ]},
    { id: "s2", title: "2. Hogyan használjuk az információidat", body: [
      "A gyűjtött információkat kizárólag a következőkre használjuk:",
      "● Szolgáltatások nyújtása, fenntartása és fejlesztése",
      "● Megkeresések és kérések megválaszolása",
      "● Rendelések feldolgozása és a kézbesítés megszervezése",
      "● A weboldal forgalmának elemzése és a tartalom fejlesztése",
      "● Jogi kötelezettségek teljesítése",
    ]},
    { id: "s3", title: "3. Sütik", body: [
      "Sütiket és helyi tárolást a következőkre használunk:",
      "● Google Analytics a hozzáférések elemzéséhez (lásd a 4. szakaszt)",
      "● Nyelvi beállítások mentése (japán / angol / egyszerűsített kínai / spanyol / francia / német / olasz / portugál / holland / koreai / arab / orosz / török / lengyel / svéd / dán / finn / norvég / magyar)",
      "● A kosár tartalmának ideiglenes tárolása",
      "● A süti-hozzájárulási sáv kezelése",
      'Ha a hozzájárulási sávban elutasítod a sütiket, nem helyezünk el elemzési sütiket. A sütiket a böngésző beállításaiban is letilthatod, de egyes funkciók esetleg nem működnek megfelelően.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Ez a weboldal a Google LLC Google Analytics szolgáltatását használja. Az adatokat anonim módon, sütik segítségével gyűjti, és nem azonosítja az egyéneket.",
      "Az adatokat a Google szervereire küldjük, és a Google adatvédelmi nyilatkozatával összhangban kezeljük.",
      "Leiratkozás: https://tools.google.com/dlpage/gaoptout",
      "A Google adatvédelmi nyilatkozata: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Megosztás harmadik felekkel", body: [
      "Személyes adataidat nem osztjuk meg, kivéve:",
      "● Kifejezett hozzájárulásoddal",
      "● Ha azt a törvény előírja",
      "● A weboldal működtetéséhez szükséges szolgáltatókkal (szállítók, Stripe és mások).",
      "Főbb külső szolgáltatások: Supabase (adatbázis és hitelesítés) / Vercel (tárhely) / Stripe (fizetések) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Biztonság", body: [
      "Megfelelő biztonsági intézkedéseket alkalmazunk a személyes adatok védelmére.",
      "· Minden kommunikáció HTTPS-en (TLS-titkosítással) történik.",
      "· A hitelesítést a Supabase Auth kezeli.",
      "· A fizetési információkat a Stripe kezeli, és soha nem tároljuk az adatbázisunkban.",
      "Az interneten azonban nem tudunk teljes biztonságot garantálni.",
    ]},
    { id: "s7", title: "7. Külső hivatkozások", body: [
      "Ez a weboldal hivatkozásokat tartalmaz az Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub és Suzuri oldalakra.",
      "Nem vagyunk felelősek az adatvédelmi gyakorlatukért. Kérjük, tekintsd át az adott szolgáltatás adatvédelmi nyilatkozatát.",
    ]},
    { id: "s8", title: "8. Gyermekek magánélete", body: [
      "Tudatosan nem gyűjtünk személyes adatokat 13 év alatti gyermekektől. Ha tudomásunkra jut, hogy egy 13 év alatti gyermek információt küldött be az űrlapjainkon keresztül, azt azonnal töröljük.",
    ]},
    { id: "s9", title: "9. A jogaid", body: [
      "Kérheted:",
      "● Hozzáférést és megerősítést",
      "● Helyesbítést, kiegészítést vagy törlést",
      "● A használat megszüntetését vagy törlést",
      "Lépj kapcsolatba velünk a kapcsolatfelvételi űrlapon keresztül. Személyazonosságod megerősítése után válaszolunk.",
    ]},
    { id: "s10", title: "10. Kapcsolat", body: [
      "Személyes adataiddal kapcsolatos kérdések vagy kérések esetén használd a weboldalon található kapcsolatfelvételi űrlapot.",
      "Személyazonosságod megerősítése után válaszolunk, kivéve, ha a törvény másként rendelkezik.",
    ]},
    { id: "s11", title: "11. A nyilatkozat módosításai", body: [
      "Ez a nyilatkozat szükség szerint módosítható. A lényeges változásokat ezen az oldalon tesszük közzé.",
      "Az érvényes változat mindig elérhető ezen az oldalon.",
    ]},
  ],
};

const ro = {
  lang: "ro" as const,
  title: "Politica de confidențialitate și cookie-uri",
  updated: "Ultima actualizare: 17 iulie 2026",
  intro: 'rt18_formula1 („site-ul”) se angajează să îți protejeze confidențialitatea. Această politică explică modul în care colectăm, folosim și gestionăm informațiile atunci când folosești site-ul.',
  tocTitle: "Cuprins",
  switchLabel: "Română",
  backHome: "← Înapoi la pagina principală",
  contact: "Contact →",
  sections: [
    { id: "s1", title: "1. Informațiile pe care le colectăm", body: [
      "Putem colecta următoarele informații:",
      "● Jurnale de acces (adresă IP, tipul browserului, paginile vizitate, URL-ul de referință, informații despre dispozitiv): colectate anonim prin Google Analytics.",
      "● Formulare de contact / comandă: numele, adresa de e-mail și conținutul trimis de tine.",
      "● Achiziții din magazin: numele destinatarului, adresa, adresa de e-mail și detaliile comenzii. Informațiile de plată sunt gestionate de Stripe și nu sunt stocate niciodată pe serverele noastre.",
      "● Cookie-uri și stocare locală: folosite pentru stocarea preferințelor de limbă, a conținutului coșului și a stării consimțământului pentru cookie-uri.",
    ]},
    { id: "s2", title: "2. Cum folosim informațiile tale", body: [
      "Folosim informațiile colectate exclusiv pentru:",
      "● Furnizarea, întreținerea și îmbunătățirea serviciilor",
      "● Răspunsul la solicitări și cereri",
      "● Procesarea comenzilor și organizarea livrării",
      "● Analiza traficului site-ului și îmbunătățirea conținutului",
      "● Respectarea obligațiilor legale",
    ]},
    { id: "s3", title: "3. Cookie-uri", body: [
      "Folosim cookie-uri și stocare locală pentru:",
      "● Google Analytics pentru analiza accesărilor (vezi secțiunea 4)",
      "● Salvarea preferințelor de limbă (japoneză / engleză / chineză simplificată / spaniolă / franceză / germană / italiană / portugheză / neerlandeză / coreeană / arabă / rusă / turcă / poloneză / suedeză / daneză / finlandeză / norvegiană / maghiară / română)",
      "● Stocarea temporară a conținutului coșului",
      "● Gestionarea bannerului de consimțământ pentru cookie-uri",
      'Dacă refuzi cookie-urile în bannerul de consimțământ, nu vom plasa cookie-uri de analiză. Poți dezactiva cookie-urile și din setările browserului, dar unele funcții s-ar putea să nu funcționeze corect.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Acest site folosește serviciul Google Analytics al Google LLC. Datele sunt colectate anonim, prin cookie-uri, și nu identifică persoanele.",
      "Datele sunt trimise către serverele Google și gestionate în conformitate cu politica de confidențialitate a Google.",
      "Renunțare: https://tools.google.com/dlpage/gaoptout",
      "Politica de confidențialitate a Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Partajarea cu terți", body: [
      "Nu partajăm datele tale personale, cu excepția:",
      "● Cu consimțământul tău explicit",
      "● Când legea o cere",
      "● Cu furnizorii de servicii necesari funcționării site-ului (transportatori, Stripe și alții).",
      "Principalele servicii externe: Supabase (bază de date și autentificare) / Vercel (găzduire) / Stripe (plăți) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Securitate", body: [
      "Aplicăm măsuri de securitate adecvate pentru protejarea datelor personale.",
      "· Toate comunicațiile se fac prin HTTPS (criptare TLS).",
      "· Autentificarea este gestionată de Supabase Auth.",
      "· Informațiile de plată sunt gestionate de Stripe și nu sunt stocate niciodată în baza noastră de date.",
      "Cu toate acestea, nu putem garanta securitate completă pe internet.",
    ]},
    { id: "s7", title: "7. Linkuri externe", body: [
      "Acest site conține linkuri către Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub și Suzuri.",
      "Nu suntem responsabili pentru practicile lor de confidențialitate. Te rugăm să consulți politica de confidențialitate a fiecărui serviciu.",
    ]},
    { id: "s8", title: "8. Confidențialitatea copiilor", body: [
      "Nu colectăm cu bună știință date personale de la copii sub 13 ani. Dacă aflăm că un copil sub 13 ani a trimis informații prin formularele noastre, le vom șterge imediat.",
    ]},
    { id: "s9", title: "9. Drepturile tale", body: [
      "Poți solicita:",
      "● Acces și confirmare",
      "● Rectificare, completare sau ștergere",
      "● Încetarea utilizării sau ștergerea",
      "Contactează-ne prin formularul de contact. Îți vom răspunde după confirmarea identității tale.",
    ]},
    { id: "s10", title: "10. Contact", body: [
      "Pentru întrebări sau solicitări privind datele tale personale, folosește formularul de contact de pe site.",
      "Îți vom răspunde după confirmarea identității tale, cu excepția cazurilor prevăzute altfel de lege.",
    ]},
    { id: "s11", title: "11. Modificări ale politicii", body: [
      "Această politică poate fi modificată după necesități. Modificările importante vor fi publicate pe această pagină.",
      "Versiunea în vigoare este întotdeauna disponibilă pe această pagină.",
    ]},
  ],
};
const sk = {
  lang: "sk" as const,
  title: "Zásady ochrany osobných údajov a súborov cookie",
  updated: "Posledná aktualizácia: 17. júla 2026",
  intro: 'rt18_formula1 („stránka“) sa zaväzuje chrániť tvoje súkromie. Tieto zásady vysvetľujú, ako zhromažďujeme, používame a spravujeme informácie, keď stránku používaš.',
  tocTitle: "Obsah",
  switchLabel: "Slovenčina",
  backHome: "← Späť na hlavnú stránku",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Informácie, ktoré zhromažďujeme", body: [
      "Môžeme zhromažďovať nasledujúce informácie:",
      "● Záznamy o prístupe (IP adresa, typ prehliadača, navštívené stránky, odkazujúca URL, informácie o zariadení): anonymne zhromažďované cez Google Analytics.",
      "● Kontaktné / objednávkové formuláre: meno, e-mailová adresa a obsah, ktorý odošleš.",
      "● Nákupy v obchode: meno príjemcu, adresa, e-mailová adresa a podrobnosti objednávky. Platobné informácie spravuje Stripe a nikdy sa neukladajú na našich serveroch.",
      "● Súbory cookie a lokálne úložisko: používajú sa na uloženie jazykových preferencií, obsahu košíka a stavu súhlasu so súbormi cookie.",
    ]},
    { id: "s2", title: "2. Ako používame tvoje informácie", body: [
      "Zhromaždené informácie používame výlučne na:",
      "● Poskytovanie, údržbu a zlepšovanie služieb",
      "● Odpovedanie na dopyty a žiadosti",
      "● Spracovanie objednávok a zabezpečenie doručenia",
      "● Analýzu návštevnosti stránky a zlepšovanie obsahu",
      "● Plnenie zákonných povinností",
    ]},
    { id: "s3", title: "3. Súbory cookie", body: [
      "Súbory cookie a lokálne úložisko používame na:",
      "● Google Analytics na analýzu prístupov (pozri časť 4)",
      "● Uloženie jazykových preferencií (japončina / angličtina / zjednodušená čínština / španielčina / francúzština / nemčina / taliančina / portugalčina / holandčina / kórejčina / arabčina / ruština / turečtina / poľština / švédčina / dánčina / fínčina / nórčina / maďarčina / rumunčina / slovenčina)",
      "● Dočasné uloženie obsahu košíka",
      "● Správu banneru súhlasu so súbormi cookie",
      'Ak v banneri súhlasu súbory cookie odmietneš, analytické súbory cookie neumiestnime. Súbory cookie môžeš vypnúť aj v nastaveniach prehliadača, niektoré funkcie však nemusia fungovať správne.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Táto stránka používa službu Google Analytics spoločnosti Google LLC. Údaje sa zhromažďujú anonymne prostredníctvom súborov cookie a neidentifikujú osoby.",
      "Údaje sa odosielajú na servery spoločnosti Google a spravujú sa v súlade so zásadami ochrany osobných údajov spoločnosti Google.",
      "Odhlásenie: https://tools.google.com/dlpage/gaoptout",
      "Zásady ochrany osobných údajov spoločnosti Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Zdieľanie s tretími stranami", body: [
      "Tvoje osobné údaje nezdieľame, okrem prípadov:",
      "● S tvojím výslovným súhlasom",
      "● Keď to vyžaduje zákon",
      "● S poskytovateľmi služieb potrebnými na fungovanie stránky (dopravcovia, Stripe a ďalší).",
      "Hlavné externé služby: Supabase (databáza a autentifikácia) / Vercel (hosting) / Stripe (platby) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Bezpečnosť", body: [
      "Na ochranu osobných údajov uplatňujeme primerané bezpečnostné opatrenia.",
      "· Všetka komunikácia prebieha cez HTTPS (šifrovanie TLS).",
      "· Autentifikáciu spravuje Supabase Auth.",
      "· Platobné informácie spravuje Stripe a nikdy sa neukladajú v našej databáze.",
      "Napriek tomu nemôžeme zaručiť úplnú bezpečnosť na internete.",
    ]},
    { id: "s7", title: "7. Externé odkazy", body: [
      "Táto stránka obsahuje odkazy na Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub a Suzuri.",
      "Nie sme zodpovední za ich postupy ochrany súkromia. Pozri si zásady ochrany osobných údajov každej služby.",
    ]},
    { id: "s8", title: "8. Súkromie detí", body: [
      "Vedome nezhromažďujeme osobné údaje od detí mladších ako 13 rokov. Ak zistíme, že dieťa mladšie ako 13 rokov odoslalo informácie cez naše formuláre, okamžite ich vymažeme.",
    ]},
    { id: "s9", title: "9. Tvoje práva", body: [
      "Môžeš požiadať o:",
      "● Prístup a potvrdenie",
      "● Opravu, doplnenie alebo vymazanie",
      "● Ukončenie používania alebo vymazanie",
      "Kontaktuj nás cez kontaktný formulár. Odpovieme ti po overení tvojej totožnosti.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "S otázkami alebo žiadosťami týkajúcimi sa tvojich osobných údajov použi kontaktný formulár na stránke.",
      "Odpovieme ti po overení tvojej totožnosti, okrem prípadov, keď zákon stanovuje inak.",
    ]},
    { id: "s11", title: "11. Zmeny zásad", body: [
      "Tieto zásady sa môžu podľa potreby meniť. Dôležité zmeny zverejníme na tejto stránke.",
      "Aktuálna verzia je vždy dostupná na tejto stránke.",
    ]},
  ],
};
const bg = {
  lang: "bg" as const,
  title: "Политика за поверителност и бисквитки",
  updated: "Последна актуализация: 17 юли 2026 г.",
  intro: 'rt18_formula1 („сайтът“) се ангажира да защитава поверителността ти. Тази политика обяснява как събираме, използваме и управляваме информацията, когато използваш сайта.',
  tocTitle: "Съдържание",
  switchLabel: "Български",
  backHome: "← Назад към началната страница",
  contact: "Контакт →",
  sections: [
    { id: "s1", title: "1. Информация, която събираме", body: [
      "Можем да събираме следната информация:",
      "● Записи за достъп (IP адрес, тип браузър, посетени страници, URL на препратка, информация за устройството): събират се анонимно чрез Google Analytics.",
      "● Формуляри за контакт / поръчки: име, имейл адрес и съдържанието, което изпращаш.",
      "● Покупки в магазина: име на получателя, адрес, имейл адрес и подробности за поръчката. Информацията за плащането се управлява от Stripe и никога не се съхранява на нашите сървъри.",
      "● Бисквитки и локално хранилище: използват се за запазване на езиковите предпочитания, съдържанието на количката и статуса на съгласието за бисквитки.",
    ]},
    { id: "s2", title: "2. Как използваме твоята информация", body: [
      "Събраната информация използваме единствено за:",
      "● Предоставяне, поддръжка и подобряване на услугите",
      "● Отговаряне на запитвания и заявки",
      "● Обработване на поръчки и осигуряване на доставката",
      "● Анализ на трафика на сайта и подобряване на съдържанието",
      "● Изпълнение на законови задължения",
    ]},
    { id: "s3", title: "3. Бисквитки", body: [
      "Използваме бисквитки и локално хранилище за:",
      "● Google Analytics за анализ на достъпа (виж раздел 4)",
      "● Запазване на езиковите предпочитания (японски / английски / опростен китайски / испански / френски / немски / италиански / португалски / нидерландски / корейски / арабски / руски / турски / полски / шведски / датски / фински / норвежки / унгарски / румънски / словашки / български)",
      "● Временно запазване на съдържанието на количката",
      "● Управление на банера за съгласие за бисквитки",
      'Ако откажеш бисквитките в банера за съгласие, няма да поставяме аналитични бисквитки. Можеш да изключиш бисквитките и в настройките на браузъра, но някои функции може да не работят правилно.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Този сайт използва услугата Google Analytics на Google LLC. Данните се събират анонимно чрез бисквитки и не идентифицират лица.",
      "Данните се изпращат на сървърите на Google и се управляват в съответствие с политиката за поверителност на Google.",
      "Отказ: https://tools.google.com/dlpage/gaoptout",
      "Политика за поверителност на Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Споделяне с трети страни", body: [
      "Не споделяме личните ти данни, освен в случаите:",
      "● С твоето изрично съгласие",
      "● Когато законът го изисква",
      "● С доставчици на услуги, необходими за функционирането на сайта (куриери, Stripe и други).",
      "Основни външни услуги: Supabase (база данни и удостоверяване) / Vercel (хостинг) / Stripe (плащания) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Сигурност", body: [
      "Прилагаме подходящи мерки за сигурност за защита на личните данни.",
      "· Цялата комуникация се осъществява чрез HTTPS (TLS криптиране).",
      "· Удостоверяването се управлява от Supabase Auth.",
      "· Информацията за плащането се управлява от Stripe и никога не се съхранява в нашата база данни.",
      "Въпреки това не можем да гарантираме пълна сигурност в интернет.",
    ]},
    { id: "s7", title: "7. Външни връзки", body: [
      "Този сайт съдържа връзки към Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub и Suzuri.",
      "Не носим отговорност за техните практики за поверителност. Виж политиката за поверителност на всяка услуга.",
    ]},
    { id: "s8", title: "8. Поверителност на децата", body: [
      "Съзнателно не събираме лични данни от деца под 13 години. Ако установим, че дете под 13 години е изпратило информация чрез нашите формуляри, ще я изтрием незабавно.",
    ]},
    { id: "s9", title: "9. Твоите права", body: [
      "Можеш да поискаш:",
      "● Достъп и потвърждение",
      "● Корекция, допълване или изтриване",
      "● Прекратяване на използването или изтриване",
      "Свържи се с нас чрез формуляра за контакт. Ще ти отговорим след проверка на самоличността ти.",
    ]},
    { id: "s10", title: "10. Контакт", body: [
      "За въпроси или заявки относно личните ти данни използвай формуляра за контакт на сайта.",
      "Ще ти отговорим след проверка на самоличността ти, освен ако законът не предвижда друго.",
    ]},
    { id: "s11", title: "11. Промени в политиката", body: [
      "Тази политика може да се променя при необходимост. Важните промени ще публикуваме на тази страница.",
      "Актуалната версия винаги е налична на тази страница.",
    ]},
  ],
};

const hr = {
  lang: "hr" as const,
  title: "Pravila o privatnosti i kolačićima",
  updated: "Posljednje ažuriranje: 17. srpnja 2026.",
  intro: 'rt18_formula1 („stranica“) obvezuje se štititi tvoju privatnost. Ova pravila objašnjavaju kako prikupljamo, koristimo i upravljamo informacijama kada koristiš stranicu.',
  tocTitle: "Sadržaj",
  switchLabel: "Hrvatski",
  backHome: "← Natrag na početnu stranicu",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Informacije koje prikupljamo", body: [
      "Možemo prikupljati sljedeće informacije:",
      "● Zapisi o pristupu (IP adresa, vrsta preglednika, posjećene stranice, URL upućivanja, informacije o uređaju): prikupljaju se anonimno putem Google Analyticsa.",
      "● Obrasci za kontakt / narudžbe: ime, adresa e-pošte i sadržaj koji pošalješ.",
      "● Kupnje u trgovini: ime primatelja, adresa, adresa e-pošte i detalji narudžbe. Podacima o plaćanju upravlja Stripe i nikada se ne pohranjuju na našim poslužiteljima.",
      "● Kolačići i lokalna pohrana: koriste se za spremanje jezičnih postavki, sadržaja košarice i statusa privole za kolačiće.",
    ]},
    { id: "s2", title: "2. Kako koristimo tvoje informacije", body: [
      "Prikupljene informacije koristimo isključivo za:",
      "● Pružanje, održavanje i poboljšanje usluga",
      "● Odgovaranje na upite i zahtjeve",
      "● Obradu narudžbi i osiguravanje dostave",
      "● Analizu prometa na stranici i poboljšanje sadržaja",
      "● Ispunjavanje zakonskih obveza",
    ]},
    { id: "s3", title: "3. Kolačići", body: [
      "Kolačiće i lokalnu pohranu koristimo za:",
      "● Google Analytics za analizu pristupa (vidi odjeljak 4)",
      "● Spremanje jezičnih postavki (japanski / engleski / pojednostavljeni kineski / španjolski / francuski / njemački / talijanski / portugalski / nizozemski / korejski / arapski / ruski / turski / poljski / švedski / danski / finski / norveški / mađarski / rumunjski / slovački / bugarski / hrvatski)",
      "● Privremeno spremanje sadržaja košarice",
      "● Upravljanje bannerom za privolu za kolačiće",
      'Ako odbiješ kolačiće u banneru za privolu, nećemo postavljati analitičke kolačiće. Kolačiće možeš isključiti i u postavkama preglednika, ali neke funkcije možda neće raditi ispravno.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Ova stranica koristi uslugu Google Analytics tvrtke Google LLC. Podaci se prikupljaju anonimno putem kolačića i ne identificiraju pojedince.",
      "Podaci se šalju na Googleove poslužitelje i njima se upravlja u skladu s Googleovim pravilima o privatnosti.",
      "Odjava: https://tools.google.com/dlpage/gaoptout",
      "Googleova pravila o privatnosti: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Dijeljenje s trećim stranama", body: [
      "Tvoje osobne podatke ne dijelimo, osim u slučajevima:",
      "● Uz tvoju izričitu privolu",
      "● Kada to zahtijeva zakon",
      "● S pružateljima usluga potrebnima za rad stranice (dostavne službe, Stripe i drugi).",
      "Glavne vanjske usluge: Supabase (baza podataka i autentifikacija) / Vercel (hosting) / Stripe (plaćanja) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sigurnost", body: [
      "Provodimo odgovarajuće sigurnosne mjere za zaštitu osobnih podataka.",
      "· Sva komunikacija odvija se putem HTTPS-a (TLS šifriranje).",
      "· Autentifikacijom upravlja Supabase Auth.",
      "· Podacima o plaćanju upravlja Stripe i nikada se ne pohranjuju u našoj bazi podataka.",
      "Međutim, ne možemo jamčiti potpunu sigurnost na internetu.",
    ]},
    { id: "s7", title: "7. Vanjske poveznice", body: [
      "Ova stranica sadrži poveznice na Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub i Suzuri.",
      "Nismo odgovorni za njihove prakse privatnosti. Pogledaj pravila o privatnosti svake usluge.",
    ]},
    { id: "s8", title: "8. Privatnost djece", body: [
      "Svjesno ne prikupljamo osobne podatke djece mlađe od 13 godina. Ako utvrdimo da je dijete mlađe od 13 godina poslalo informacije putem naših obrazaca, odmah ćemo ih izbrisati.",
    ]},
    { id: "s9", title: "9. Tvoja prava", body: [
      "Možeš zatražiti:",
      "● Pristup i potvrdu",
      "● Ispravak, dopunu ili brisanje",
      "● Prestanak korištenja ili brisanje",
      "Kontaktiraj nas putem obrasca za kontakt. Odgovorit ćemo nakon provjere tvog identiteta.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "Za pitanja ili zahtjeve u vezi s tvojim osobnim podacima koristi obrazac za kontakt na stranici.",
      "Odgovorit ćemo nakon provjere tvog identiteta, osim ako zakon ne propisuje drukčije.",
    ]},
    { id: "s11", title: "11. Izmjene pravila", body: [
      "Ova se pravila mogu mijenjati prema potrebi. Važne izmjene objavit ćemo na ovoj stranici.",
      "Aktualna verzija uvijek je dostupna na ovoj stranici.",
    ]},
  ],
};

const sl = {
  lang: "sl" as const,
  title: "Pravila o zasebnosti in piškotkih",
  updated: "Zadnja posodobitev: 17. julij 2026.",
  intro: 'rt18_formula1 (»stran«) se zavezuje k varovanju tvoje zasebnosti. Ta pravila pojasnjujejo, kako zbiramo, uporabljamo in upravljamo informacije, ko uporabljaš stran.',
  tocTitle: "Vsebina",
  switchLabel: "Slovenščina",
  backHome: "← Nazaj na domačo stran",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Informacije, ki jih zbiramo", body: [
      "Zbiramo lahko naslednje informacije:",
      "● Zapisi o dostopu (IP-naslov, vrsta brskalnika, obiskane strani, URL napotitelja, informacije o napravi): zbirajo se anonimno prek Google Analytics.",
      "● Kontaktni obrazci / naročila: ime, e-poštni naslov in vsebina, ki jo pošlješ.",
      "● Nakupi v trgovini: ime prejemnika, naslov, e-poštni naslov in podrobnosti naročila. Podatke o plačilu upravlja Stripe in nikoli niso shranjeni na naših strežnikih.",
      "● Piškotki in lokalna shramba: uporabljajo se za shranjevanje jezikovnih nastavitev, vsebine košarice in statusa privolitve za piškotke.",
    ]},
    { id: "s2", title: "2. Kako uporabljamo tvoje informacije", body: [
      "Zbrane informacije uporabljamo izključno za:",
      "● Zagotavljanje, vzdrževanje in izboljševanje storitev",
      "● Odgovarjanje na poizvedbe in zahteve",
      "● Obdelavo naročil in zagotavljanje dostave",
      "● Analizo prometa na strani in izboljševanje vsebine",
      "● Izpolnjevanje zakonskih obveznosti",
    ]},
    { id: "s3", title: "3. Piškotki", body: [
      "Piškotke in lokalno shrambo uporabljamo za:",
      "● Google Analytics za analizo dostopa (glej razdelek 4)",
      "● Shranjevanje jezikovnih nastavitev (japonščina / angleščina / poenostavljena kitajščina / španščina / francoščina / nemščina / italijanščina / portugalščina / nizozemščina / korejščina / arabščina / ruščina / turščina / poljščina / švedščina / danščina / finščina / norveščina / madžarščina / romunščina / slovaščina / bolgarščina / hrvaščina / slovenščina)",
      "● Začasno shranjevanje vsebine košarice",
      "● Upravljanje pasice za privolitev za piškotke",
      'Če v pasici za privolitev zavrneš piškotke, ne bomo namestili analitičnih piškotkov. Piškotke lahko onemogočiš tudi v nastavitvah brskalnika, vendar nekatere funkcije morda ne bodo delovale pravilno.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Ta stran uporablja storitev Google Analytics podjetja Google LLC. Podatki se zbirajo anonimno prek piškotkov in ne identificirajo posameznikov.",
      "Podatki se pošljejo na Googlove strežnike in se upravljajo v skladu z Googlovimi pravili o zasebnosti.",
      "Odjava: https://tools.google.com/dlpage/gaoptout",
      "Googlova pravila o zasebnosti: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Deljenje s tretjimi osebami", body: [
      "Tvojih osebnih podatkov ne delimo, razen v primerih:",
      "● S tvojo izrecno privolitvijo",
      "● Kadar to zahteva zakon",
      "● S ponudniki storitev, potrebnimi za delovanje strani (dostavne službe, Stripe in drugi).",
      "Glavne zunanje storitve: Supabase (baza podatkov in avtentikacija) / Vercel (gostovanje) / Stripe (plačila) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Varnost", body: [
      "Izvajamo ustrezne varnostne ukrepe za zaščito osebnih podatkov.",
      "· Vsa komunikacija poteka prek HTTPS (šifriranje TLS).",
      "· Avtentikacijo upravlja Supabase Auth.",
      "· Podatke o plačilu upravlja Stripe in nikoli niso shranjeni v naši bazi podatkov.",
      "Vendar ne moremo zagotoviti popolne varnosti na internetu.",
    ]},
    { id: "s7", title: "7. Zunanje povezave", body: [
      "Ta stran vsebuje povezave na Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub in Suzuri.",
      "Nismo odgovorni za njihove prakse zasebnosti. Oglej si pravila o zasebnosti vsake storitve.",
    ]},
    { id: "s8", title: "8. Zasebnost otrok", body: [
      "Zavestno ne zbiramo osebnih podatkov otrok, mlajših od 13 let. Če ugotovimo, da je otrok, mlajši od 13 let, poslal informacije prek naših obrazcev, jih bomo takoj izbrisali.",
    ]},
    { id: "s9", title: "9. Tvoje pravice", body: [
      "Zahtevaš lahko:",
      "● Dostop in potrditev",
      "● Popravek, dopolnitev ali izbris",
      "● Prenehanje uporabe ali izbris",
      "Kontaktiraj nas prek kontaktnega obrazca. Odgovorili bomo po preverjanju tvoje identitete.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "Za vprašanja ali zahteve v zvezi s tvojimi osebnimi podatki uporabi kontaktni obrazec na strani.",
      "Odgovorili bomo po preverjanju tvoje identitete, razen če zakon določa drugače.",
    ]},
    { id: "s11", title: "11. Spremembe pravil", body: [
      "Ta pravila se lahko po potrebi spremenijo. Pomembne spremembe bomo objavili na tej strani.",
      "Aktualna različica je vedno na voljo na tej strani.",
    ]},
  ],
};

const lt = {
  lang: "lt" as const,
  title: "Privatumo ir slapukų politika",
  updated: "Paskutinį kartą atnaujinta: 2026 m. liepos 17 d.",
  intro: 'rt18_formula1 („svetainė“) įsipareigoja saugoti tavo privatumą. Ši politika paaiškina, kaip renkame, naudojame ir tvarkome informaciją, kai naudojiesi svetaine.',
  tocTitle: "Turinys",
  switchLabel: "Lietuvių",
  backHome: "← Atgal į pagrindinį puslapį",
  contact: "Kontaktai →",
  sections: [
    { id: "s1", title: "1. Informacija, kurią renkame", body: [
      "Galime rinkti šią informaciją:",
      "● Prieigos įrašai (IP adresas, naršyklės tipas, aplankyti puslapiai, nukreipėjo URL, įrenginio informacija): renkami anonimiškai per Google Analytics.",
      "● Kontaktinės formos / užsakymai: vardas, el. pašto adresas ir tavo pateiktas turinys.",
      "● Pirkiniai parduotuvėje: gavėjo vardas, adresas, el. pašto adresas ir užsakymo detalės. Mokėjimo duomenis tvarko Stripe ir jie niekada nesaugomi mūsų serveriuose.",
      "● Slapukai ir vietinė saugykla: naudojami kalbos nuostatoms, krepšelio turiniui ir sutikimo dėl slapukų būsenai saugoti.",
    ]},
    { id: "s2", title: "2. Kaip naudojame tavo informaciją", body: [
      "Surinktą informaciją naudojame tik:",
      "● Paslaugoms teikti, prižiūrėti ir gerinti",
      "● Atsakyti į užklausas ir prašymus",
      "● Užsakymams apdoroti ir pristatymui užtikrinti",
      "● Svetainės srautui analizuoti ir turiniui gerinti",
      "● Teisiniams įsipareigojimams vykdyti",
    ]},
    { id: "s3", title: "3. Slapukai", body: [
      "Slapukus ir vietinę saugyklą naudojame:",
      "● Google Analytics prieigai analizuoti (žr. 4 skyrių)",
      "● Kalbos nuostatoms saugoti (japonų / anglų / supaprastinta kinų / ispanų / prancūzų / vokiečių / italų / portugalų / olandų / korėjiečių / arabų / rusų / turkų / lenkų / švedų / danų / suomių / norvegų / vengrų / rumunų / slovakų / bulgarų / kroatų / slovėnų / lietuvių)",
      "● Krepšelio turiniui laikinai saugoti",
      "● Sutikimo dėl slapukų juostai tvarkyti",
      'Jei sutikimo juostoje atsisakysi slapukų, analitinių slapukų neįdiegsime. Slapukus gali išjungti ir naršyklės nustatymuose, tačiau kai kurios funkcijos gali veikti netinkamai.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Ši svetainė naudoja Google LLC paslaugą Google Analytics. Duomenys per slapukus renkami anonimiškai ir neidentifikuoja asmenų.",
      "Duomenys siunčiami į Google serverius ir tvarkomi pagal Google privatumo politiką.",
      "Atsisakymas: https://tools.google.com/dlpage/gaoptout",
      "Google privatumo politika: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Dalijimasis su trečiosiomis šalimis", body: [
      "Tavo asmens duomenimis nesidalijame, išskyrus atvejus:",
      "● Gavę tavo aiškų sutikimą",
      "● Kai to reikalauja įstatymai",
      "● Su paslaugų teikėjais, reikalingais svetainės veikimui (pristatymo tarnybomis, Stripe ir kt.).",
      "Pagrindinės išorinės paslaugos: Supabase (duomenų bazė ir autentifikavimas) / Vercel (priegloba) / Stripe (mokėjimai) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Saugumas", body: [
      "Taikome tinkamas saugumo priemones asmens duomenims apsaugoti.",
      "· Visa komunikacija vyksta per HTTPS (TLS šifravimas).",
      "· Autentifikavimą tvarko Supabase Auth.",
      "· Mokėjimo duomenis tvarko Stripe ir jie niekada nesaugomi mūsų duomenų bazėje.",
      "Tačiau visiško saugumo internete užtikrinti negalime.",
    ]},
    { id: "s7", title: "7. Išorinės nuorodos", body: [
      "Šioje svetainėje yra nuorodų į Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub ir Suzuri.",
      "Neatsakome už jų privatumo praktiką. Peržiūrėk kiekvienos paslaugos privatumo politiką.",
    ]},
    { id: "s8", title: "8. Vaikų privatumas", body: [
      "Sąmoningai nerenkame jaunesnių nei 13 metų vaikų asmens duomenų. Jei sužinosime, kad jaunesnis nei 13 metų vaikas per mūsų formas pateikė informaciją, ją nedelsdami ištrinsime.",
    ]},
    { id: "s9", title: "9. Tavo teisės", body: [
      "Gali prašyti:",
      "● Prieigos ir patvirtinimo",
      "● Ištaisyti, papildyti ar ištrinti",
      "● Nutraukti naudojimą arba ištrinti",
      "Susisiek su mumis per kontaktinę formą. Atsakysime patikrinę tavo tapatybę.",
    ]},
    { id: "s10", title: "10. Kontaktai", body: [
      "Jei turi klausimų ar prašymų dėl savo asmens duomenų, naudokis svetainės kontaktine forma.",
      "Atsakysime patikrinę tavo tapatybę, nebent įstatymai numato kitaip.",
    ]},
    { id: "s11", title: "11. Politikos pakeitimai", body: [
      "Ši politika prireikus gali būti keičiama. Svarbius pakeitimus paskelbsime šiame puslapyje.",
      "Aktuali versija visada prieinama šiame puslapyje.",
    ]},
  ],
};

const lv = {
  lang: "lv" as const,
  title: "Privātuma un sīkdatņu politika",
  updated: "Pēdējoreiz atjaunināts: 2026. gada 17. jūlijā",
  intro: 'rt18_formula1 („vietne“) apņemas aizsargāt tavu privātumu. Šī politika skaidro, kā mēs vācam, izmantojam un apstrādājam informāciju, kad izmanto vietni.',
  tocTitle: "Saturs",
  switchLabel: "Latviešu",
  backHome: "← Atpakaļ uz sākumlapu",
  contact: "Kontakti →",
  sections: [
    { id: "s1", title: "1. Informācija, ko mēs vācam", body: [
      "Mēs varam vākt šādu informāciju:",
      "● Piekļuves ieraksti (IP adrese, pārlūkprogrammas veids, apmeklētās lapas, novirzītāja URL, ierīces informācija): tiek vākti anonīmi, izmantojot Google Analytics.",
      "● Kontaktformas / pasūtījumi: vārds, e-pasta adrese un tavs iesniegtais saturs.",
      "● Pirkumi veikalā: saņēmēja vārds, adrese, e-pasta adrese un pasūtījuma detaļas. Maksājumu datus apstrādā Stripe, un tie nekad netiek glabāti mūsu serveros.",
      "● Sīkdatnes un vietējā krātuve: tiek izmantotas valodas iestatījumu, groza satura un sīkdatņu piekrišanas statusa glabāšanai.",
    ]},
    { id: "s2", title: "2. Kā mēs izmantojam tavu informāciju", body: [
      "Savākto informāciju mēs izmantojam tikai, lai:",
      "● Sniegtu, uzturētu un uzlabotu pakalpojumus",
      "● Atbildētu uz jautājumiem un pieprasījumiem",
      "● Apstrādātu pasūtījumus un nodrošinātu piegādi",
      "● Analizētu vietnes datplūsmu un uzlabotu saturu",
      "● Izpildītu juridiskās saistības",
    ]},
    { id: "s3", title: "3. Sīkdatnes", body: [
      "Mēs izmantojam sīkdatnes un vietējo krātuvi:",
      "● Google Analytics piekļuves analīzei (sk. 4. sadaļu)",
      "● Valodas iestatījumu glabāšanai (japāņu / angļu / vienkāršotā ķīniešu / spāņu / franču / vācu / itāļu / portugāļu / nīderlandiešu / korejiešu / arābu / krievu / turku / poļu / zviedru / dāņu / somu / norvēģu / ungāru / rumāņu / slovāku / bulgāru / horvātu / slovēņu / lietuviešu / latviešu)",
      "● Groza satura īslaicīgai glabāšanai",
      "● Sīkdatņu piekrišanas joslas pārvaldībai",
      'Ja piekrišanas joslā atteiksies no sīkdatnēm, analītiskās sīkdatnes netiks iestatītas. Sīkdatnes vari atspējot arī pārlūkprogrammas iestatījumos, taču dažas funkcijas var nedarboties pareizi.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Šī vietne izmanto Google LLC pakalpojumu Google Analytics. Dati, izmantojot sīkdatnes, tiek vākti anonīmi un neidentificē personas.",
      "Dati tiek nosūtīti uz Google serveriem un apstrādāti saskaņā ar Google privātuma politiku.",
      "Atteikšanās: https://tools.google.com/dlpage/gaoptout",
      "Google privātuma politika: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Dalīšanās ar trešajām pusēm", body: [
      "Mēs nedalāmies ar taviem personas datiem, izņemot gadījumus:",
      "● Kad esam saņēmuši tavu skaidru piekrišanu",
      "● Kad to pieprasa likums",
      "● Ar pakalpojumu sniedzējiem, kas nepieciešami vietnes darbībai (piegādes dienestiem, Stripe u. c.).",
      "Galvenie ārējie pakalpojumi: Supabase (datubāze un autentifikācija) / Vercel (mitināšana) / Stripe (maksājumi) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Drošība", body: [
      "Mēs īstenojam atbilstošus drošības pasākumus personas datu aizsardzībai.",
      "· Visa saziņa notiek, izmantojot HTTPS (TLS šifrēšanu).",
      "· Autentifikāciju pārvalda Supabase Auth.",
      "· Maksājumu datus pārvalda Stripe, un tie nekad netiek glabāti mūsu datubāzē.",
      "Tomēr pilnīgu drošību internetā nevaram garantēt.",
    ]},
    { id: "s7", title: "7. Ārējās saites", body: [
      "Šajā vietnē ir saites uz Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub un Suzuri.",
      "Mēs neatbildam par to privātuma praksi. Lūdzu, iepazīsties ar katra pakalpojuma privātuma politiku.",
    ]},
    { id: "s8", title: "8. Bērnu privātums", body: [
      "Mēs apzināti nevācam personas datus no bērniem, kas jaunāki par 13 gadiem. Ja uzzināsim, ka bērns, kas jaunāks par 13 gadiem, ir iesniedzis informāciju, izmantojot mūsu formas, mēs to nekavējoties dzēsīsim.",
    ]},
    { id: "s9", title: "9. Tavas tiesības", body: [
      "Tu vari pieprasīt:",
      "● Piekļuvi un apstiprinājumu",
      "● Labošanu, papildināšanu vai dzēšanu",
      "● Izmantošanas pārtraukšanu vai dzēšanu",
      "Sazinies ar mums, izmantojot kontaktformu. Mēs atbildēsim pēc tavas identitātes pārbaudes.",
    ]},
    { id: "s10", title: "10. Kontakti", body: [
      "Ja tev ir jautājumi vai pieprasījumi par saviem personas datiem, izmanto vietnes kontaktformu.",
      "Mēs atbildēsim pēc tavas identitātes pārbaudes, ja vien likums nenosaka citādi.",
    ]},
    { id: "s11", title: "11. Politikas izmaiņas", body: [
      "Šī politika vajadzības gadījumā var tikt mainīta. Būtiskas izmaiņas publicēsim šajā lapā.",
      "Aktuālā versija vienmēr ir pieejama šajā lapā.",
    ]},
  ],
};

function PrivacyContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const paramLang = searchParams.get("lang");
  const pathLang =
    pathname === "/en" || pathname.startsWith("/en/")
      ? "en"
      : pathname === "/zh" || pathname.startsWith("/zh/")
        ? "zh"
        : pathname === "/es" || pathname.startsWith("/es/")
          ? "es"
          : pathname === "/fr" || pathname.startsWith("/fr/")
            ? "fr"
            : pathname === "/de" || pathname.startsWith("/de/")
              ? "de"
              : pathname === "/it" || pathname.startsWith("/it/")
                ? "it"
                : pathname === "/pt" || pathname.startsWith("/pt/")
                  ? "pt"
                  : pathname === "/nl" || pathname.startsWith("/nl/")
                    ? "nl"
                    : pathname === "/ko" || pathname.startsWith("/ko/")
                      ? "ko"
                      : pathname === "/ar" || pathname.startsWith("/ar/")
                        ? "ar"
                        : pathname === "/ru" || pathname.startsWith("/ru/")
                          ? "ru"
                          : pathname === "/tr" || pathname.startsWith("/tr/")
                            ? "tr"
                            : pathname === "/pl" || pathname.startsWith("/pl/")
                              ? "pl"
                              : pathname === "/sv" || pathname.startsWith("/sv/")
                                ? "sv"
                                : pathname === "/da" || pathname.startsWith("/da/")
                                  ? "da"
                                  : pathname === "/fi" || pathname.startsWith("/fi/")
                                    ? "fi"
                                    : pathname === "/no" || pathname.startsWith("/no/")
                                      ? "no"
                                      : pathname === "/hu" || pathname.startsWith("/hu/")
                                        ? "hu"
                                        : pathname === "/ro" || pathname.startsWith("/ro/")
                                          ? "ro"
                                          : pathname === "/sk" || pathname.startsWith("/sk/")
                                            ? "sk"
                                            : pathname === "/bg" || pathname.startsWith("/bg/")
                                              ? "bg"
                                              : pathname === "/hr" || pathname.startsWith("/hr/")
                                                ? "hr"
                                                : pathname === "/sl" || pathname.startsWith("/sl/")
                                                  ? "sl"
                                                  : pathname === "/lt" || pathname.startsWith("/lt/")
                                                    ? "lt"
                                                    : pathname === "/lv" || pathname.startsWith("/lv/")
                                                      ? "lv"
                                                      : "ja";
  const [lang, setLang] = useState<"ja" | "en" | "zh" | "es" | "fr" | "de" | "it" | "pt" | "nl" | "ko" | "ar" | "ru" | "tr" | "pl" | "sv" | "da" | "fi" | "no" | "hu" | "ro" | "sk" | "bg" | "hr" | "sl" | "lt" | "lv">(
    paramLang === "en" || paramLang === "zh" || paramLang === "es" || paramLang === "fr" || paramLang === "de" || paramLang === "it" || paramLang === "pt" || paramLang === "nl" || paramLang === "ko" || paramLang === "ar" || paramLang === "ru" || paramLang === "tr" || paramLang === "sv" || paramLang === "da" || paramLang === "fi" || paramLang === "no" || paramLang === "hu" || paramLang === "ro" ? paramLang : paramLang === "sk" ? paramLang : paramLang === "bg" ? paramLang : paramLang === "hr" ? paramLang : paramLang === "sl" ? paramLang : paramLang === "lt" ? paramLang : paramLang === "lv" ? paramLang : paramLang === "pl" ? paramLang : pathLang
  );

  useEffect(() => {
    if (paramLang === "en" || paramLang === "ja" || paramLang === "zh" || paramLang === "es" || paramLang === "fr" || paramLang === "de" || paramLang === "it" || paramLang === "pt" || paramLang === "nl" || paramLang === "ko" || paramLang === "ar" || paramLang === "ru" || paramLang === "tr" || paramLang === "pl" || paramLang === "sv" || paramLang === "da" || paramLang === "fi" || paramLang === "no" || paramLang === "hu" || paramLang === "ro" || paramLang === "sk" || paramLang === "bg" || paramLang === "hr" || paramLang === "sl" || paramLang === "lt" || paramLang === "lv") setLang(paramLang);
    else setLang(pathLang);
  }, [paramLang, pathLang]);

  const switchLang = (next: "ja" | "en" | "zh" | "es" | "fr" | "de" | "it" | "pt" | "nl" | "ko" | "ar" | "ru" | "tr" | "pl" | "sv" | "da" | "fi" | "no" | "hu" | "ro" | "sk" | "bg" | "hr" | "sl" | "lt" | "lv") => {
    setLang(next);
    router.replace(
      next === "ja" ? "/cookie-privacy-policy" : `/${next}/cookie-privacy-policy`,
      { scroll: false }
    );
  };

  const c = lang === "ja" ? ja : lang === "zh" ? zh : lang === "es" ? es : lang === "fr" ? fr : lang === "de" ? de : lang === "it" ? it : lang === "pt" ? pt : lang === "nl" ? nl : lang === "ko" ? ko : lang === "ar" ? ar : lang === "ru" ? ru : lang === "hu" ? hu : lang === "ro" ? ro : lang === "sk" ? sk : lang === "bg" ? bg : lang === "hr" ? hr : lang === "sl" ? sl : lang === "lt" ? lt : lang === "lv" ? lv : lang === "no" ? no : lang === "fi" ? fi : lang === "da" ? da : lang === "sv" ? sv : lang === "pl" ? pl : lang === "tr" ? tr : en;
  const homeHref = lang === "ja" ? "/" : `/${lang}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
      <div className="flex items-start justify-between mb-8">
        <div className="flex-1 min-w-0 pe-4">
          <Link href={homeHref} className="text-xs font-bold text-gray-400 hover:text-black transition-colors mb-3 inline-block">
            <span className="inline-block rtl:-scale-x-100">←</span> Home
          </Link>
          <h1 className="text-2xl md:text-4xl font-black tracking-tight rtl:tracking-normaler leading-tight">{c.title}</h1>
          <p className="text-xs text-gray-400 mt-2 font-bold">{c.updated}</p>
        </div>
        <div className="shrink-0 inline-flex items-center border border-black/20 rounded-full p-0.5 mt-1" role="group" aria-label="Language / 言語 / 语言 / Idioma / Langue / Sprache / Lingua / Idioma / Taal / 한국어 / العربية / Русский / Türkçe / Polski / Svenska / Dansk / Suomi / Norsk / Magyar / Română / Slovenčina / Български / Hrvatski / Slovenščina / Lietuvių / Latviešu">
          {([
            { value: "ja", label: "JA" },
            { value: "en", label: "EN" },
            { value: "zh", label: "中文" },
            { value: "es", label: "ES" },
            { value: "fr", label: "FR" },
            { value: "de", label: "DE" },
            { value: "it", label: "IT" },
            { value: "pt", label: "PT" },
            { value: "nl", label: "NL" },
            { value: "ko", label: "KO" },
            { value: "ar", label: "AR" },
            { value: "ru", label: "RU" },
            { value: "tr", label: "TR" },
            { value: "pl", label: "PL" },
            { value: "sv", label: "SV" },
            { value: "da", label: "DA" },
            { value: "fi", label: "FI" },
            { value: "no", label: "NO" },
            { value: "hu", label: "HU" },
            { value: "ro", label: "RO" },
            { value: "sk", label: "SK" },
            { value: "bg", label: "BG" },
            { value: "hr", label: "HR" },
            { value: "sl", label: "SL" },
            { value: "lt", label: "LT" },
            { value: "lv", label: "LV" },
          ] as const).map((option) => (
            <button
              key={option.value}
              onClick={() => switchLang(option.value)}
              aria-pressed={lang === option.value}
              className={`text-[10px] font-black uppercase tracking-widest rtl:tracking-normal rounded-full px-2.5 py-1 transition-all ${lang === option.value ? "bg-black text-white" : "text-gray-500 hover:text-black"}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed mb-10 p-5 bg-gray-50 rounded-2xl border border-black/5 font-medium">{c.intro}</p>
      <div className="mb-12 p-5 bg-black text-white rounded-2xl">
        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] rtl:tracking-normal text-gray-400 mb-4">{c.tocTitle}</h2>
        <ul className="space-y-2">
          {c.sections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-xs font-bold text-gray-300 hover:text-white transition-colors">{s.title}</a></li>
          ))}
        </ul>
      </div>
      <div className="space-y-12">
        {c.sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="text-sm md:text-base font-black mb-4 pb-2 border-b border-black/10">{s.title}</h2>
            <div className="space-y-2">
              {s.body.map((line, i) => (
                <p key={i} className={`text-sm leading-relaxed font-medium ${line.startsWith("●") || line.startsWith("·") || line.startsWith("  ·") ? "text-gray-700 ps-2" : "text-gray-600"}`}>{line}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="mt-16 pt-8 border-t border-black/10 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <Link href={homeHref} className="text-sm font-bold text-gray-400 hover:text-black transition-colors">{c.backHome}</Link>
        <Link href={lang === "ja" ? "/shop/inquiry" : `/${lang}/shop/inquiry`} className="text-sm font-bold text-gray-400 hover:text-black transition-colors">{c.contact}</Link>
      </div>
    </div>
  );
}

export default function CookiePrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col text-black">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="py-20 text-center text-sm text-gray-400">Loading...</div>}>
          <PrivacyContent />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
