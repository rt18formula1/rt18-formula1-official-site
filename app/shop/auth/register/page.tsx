"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

type Step = "account" | "profile" | "address" | "agree" | "done";

const t = {
  ja: {
    alreadyHave: "アカウントはこちらからログイン",
    title: "アカウント作成",
    steps: {
      account: "アカウント情報",
      profile: "プロフィール",
      address: "住所",
      agree: "利用規約",
    },
    email: "メールアドレス",
    password: "パスワード",
    passwordNote: "8文字以上",
    passwordConfirm: "パスワード（確認）",
    passwordConfirmNote: "確認入力",
    next: "次へ",
    back: "戻る",
    lastName: "姓",
    firstName: "名",
    userId: "ユーザヾID",
    userIdNote: "任意。未入力の場合は自動発行。後から変更可能。",
    postalCode: "郵便番号",
    prefecture: "都道府県",
    city: "市区町村",
    address1: "住所（1）",
    address2: "住所（2）",
    address2Note: "任意",
    country: "国",
    search: "検索",
    skip: "スキップ（デジタルonly）",
    privacyTitle: "プライバシーポリシー / 利用規約",
    privacyBody: [
      "当サイトは注文処理・商品配送の目的で、お名前・メールアドレス・住所などの個人情報を取扱います。",
      "個人情報は注文履行に必要な範囲を除き、第三者に提供しません。",
      "データは安全に保管され、お問い合わせにより削除を請求できます。",
      "アカウント作成で、注文確認・発送通知メールの受信に同意したことになります。",
      "返品・返金は商品の缕疵・説明郸異の場合に限り対応します。",
      "デジタル商品はコンテンツ配信後の返金はできません。",
      "物理商品は到着後7日以内に問題があればご連絡ください。",
    ],
    agreeCheck: "プライバシーポリシー・利用規約を読み、同意します。",
    createAccount: "アカウント作成",
    creating: "作成中...",
    doneTitle: "メールをご確認ください",
    doneBody1: "に確認リンクを送信しました。リンクをクリックしてアカウントを有効化してください。",
    backToShop: "ショップに戻る",
    errMismatch: "パスワードが一致しません",
    errShort: "パスワードは8文字以上です",
    errDuplicate: "このメールアドレスは登録済みです。ログインしてください。",
    prefixAt: "@",
  },
  en: {
    alreadyHave: "Already have an account? Sign in",
    title: "Create Account",
    steps: {
      account: "Account Info",
      profile: "Profile",
      address: "Address",
      agree: "Privacy Policy",
    },
    email: "Email",
    password: "Password",
    passwordNote: "8+ characters",
    passwordConfirm: "Confirm Password",
    passwordConfirmNote: "confirm password",
    next: "Next",
    back: "Back",
    lastName: "Last Name",
    firstName: "First Name",
    userId: "User ID",
    userIdNote: "Optional. An anonymous ID will be assigned if left blank. Can be changed later.",
    postalCode: "Postal Code",
    prefecture: "Prefecture",
    city: "City / Town",
    address1: "Address Line 1",
    address2: "Address Line 2",
    address2Note: "optional",
    country: "Country",
    search: "Search",
    skip: "Skip (Digital only)",
    privacyTitle: "Privacy Policy / Terms of Service",
    privacyBody: [
      "This shop collects your personal information (name, email, address) for the purpose of processing orders and delivering products.",
      "Your information will not be shared with third parties except as necessary to fulfill your order.",
      "Your data is stored securely and you may request deletion at any time by contacting us.",
      "By creating an account, you agree to receive order confirmation and shipping notification emails.",
      "All purchases are final unless the product is defective or not as described.",
      "For digital products, refunds are not available after the content has been delivered.",
      "For physical products, please contact us within 7 days of receipt if there is an issue.",
    ],
    agreeCheck: "I have read and agree to the Privacy Policy and Terms of Service.",
    createAccount: "Create Account",
    creating: "Creating account...",
    doneTitle: "Check your email",
    doneBody1: "We sent a confirmation link to",
    backToShop: "Back to Shop",
    errMismatch: "Passwords do not match",
    errShort: "Password must be at least 8 characters",
    errDuplicate: "This email is already registered. Please sign in instead.",
    prefixAt: "@",
  },
  zh: {
    alreadyHave: "已有账户？点此登录",
    title: "创建账户",
    steps: {
      account: "账户信息",
      profile: "个人资料",
      address: "地址",
      agree: "隐私政策",
    },
    email: "邮箱地址",
    password: "密码",
    passwordNote: "至少 8 个字符",
    passwordConfirm: "确认密码",
    passwordConfirmNote: "再次输入密码",
    next: "下一步",
    back: "返回",
    lastName: "姓",
    firstName: "名",
    userId: "用户 ID",
    userIdNote: "可选。留空将自动分配，之后可修改。",
    postalCode: "邮政编码",
    prefecture: "都道府县",
    city: "市／区",
    address1: "地址（1）",
    address2: "地址（2）",
    address2Note: "可选",
    country: "国家",
    search: "搜索",
    skip: "跳过（仅数字商品）",
    privacyTitle: "隐私政策 / 服务条款",
    privacyBody: [
      "本商店为处理订单与配送商品，会收集您的姓名、邮箱地址、地址等个人信息。",
      "除履行订单所必需外，不会向第三方提供您的个人信息。",
      "数据将被安全保管，您可随时联系我们要求删除。",
      "创建账户即表示同意接收订单确认与发货通知邮件。",
      "除商品存在缺陷或与描述不符外，所有购买均为最终交易，不予退货退款。",
      "数字商品在内容交付后不予退款。",
      "实物商品如有问题，请在收货后 7 天内联系我们。",
    ],
    agreeCheck: "我已阅读并同意隐私政策与服务条款。",
    createAccount: "创建账户",
    creating: "创建中...",
    doneTitle: "请查收邮件",
    doneBody1: "我们已向以下邮箱发送确认链接，请点击链接激活账户：",
    backToShop: "返回商店",
    errMismatch: "两次输入的密码不一致",
    errShort: "密码至少需要 8 个字符",
    errDuplicate: "该邮箱已注册，请直接登录。",
    prefixAt: "@",
  },
  es: {
    alreadyHave: "¿Ya tienes cuenta? Inicia sesión",
    title: "Crear cuenta",
    steps: {
      account: "Datos de la cuenta",
      profile: "Perfil",
      address: "Dirección",
      agree: "Política de privacidad",
    },
    email: "Correo electrónico",
    password: "Contraseña",
    passwordNote: "8 caracteres o más",
    passwordConfirm: "Confirmar contraseña",
    passwordConfirmNote: "confirma la contraseña",
    next: "Siguiente",
    back: "Volver",
    lastName: "Apellidos",
    firstName: "Nombre",
    userId: "ID de usuario",
    userIdNote: "Opcional. Si lo dejas en blanco se asignará un ID anónimo. Podrás cambiarlo más tarde.",
    postalCode: "Código postal",
    prefecture: "Prefectura",
    city: "Ciudad / localidad",
    address1: "Dirección (línea 1)",
    address2: "Dirección (línea 2)",
    address2Note: "opcional",
    country: "País",
    search: "Buscar",
    skip: "Omitir (solo digital)",
    privacyTitle: "Política de privacidad / Condiciones del servicio",
    privacyBody: [
      "Esta tienda recopila tu información personal (nombre, correo electrónico y dirección) con el fin de procesar pedidos y entregar productos.",
      "Tu información no se compartirá con terceros salvo en la medida necesaria para completar tu pedido.",
      "Tus datos se almacenan de forma segura y puedes solicitar su eliminación en cualquier momento contactando con nosotros.",
      "Al crear una cuenta, aceptas recibir correos de confirmación de pedido y de notificación de envío.",
      "Todas las compras son definitivas salvo que el producto sea defectuoso o no coincida con la descripción.",
      "En productos digitales, no se realizan reembolsos una vez entregado el contenido.",
      "En productos físicos, contacta con nosotros en un plazo de 7 días desde la recepción si hay algún problema.",
    ],
    agreeCheck: "He leído y acepto la Política de privacidad y las Condiciones del servicio.",
    createAccount: "Crear cuenta",
    creating: "Creando cuenta...",
    doneTitle: "Revisa tu correo",
    doneBody1: "Hemos enviado un enlace de confirmación a",
    backToShop: "Volver a la tienda",
    errMismatch: "Las contraseñas no coinciden",
    errShort: "La contraseña debe tener al menos 8 caracteres",
    errDuplicate: "Este correo ya está registrado. Inicia sesión en su lugar.",
    prefixAt: "@",
  },
  fr: {
    alreadyHave: "Vous avez déjà un compte ? Connectez-vous",
    title: "Créer un compte",
    steps: {
      account: "Informations du compte",
      profile: "Profil",
      address: "Adresse",
      agree: "Politique de confidentialité",
    },
    email: "Adresse e-mail",
    password: "Mot de passe",
    passwordNote: "8 caractères ou plus",
    passwordConfirm: "Confirmer le mot de passe",
    passwordConfirmNote: "confirmez le mot de passe",
    next: "Suivant",
    back: "Retour",
    lastName: "Nom de famille",
    firstName: "Prénom",
    userId: "Identifiant utilisateur",
    userIdNote: "Facultatif. Si vous laissez ce champ vide, un identifiant anonyme vous sera attribué. Vous pourrez le modifier plus tard.",
    postalCode: "Code postal",
    prefecture: "Préfecture",
    city: "Ville / commune",
    address1: "Adresse (ligne 1)",
    address2: "Adresse (ligne 2)",
    address2Note: "facultatif",
    country: "Pays",
    search: "Rechercher",
    skip: "Passer (numérique uniquement)",
    privacyTitle: "Politique de confidentialité / Conditions d’utilisation",
    privacyBody: [
      "Cette boutique collecte vos informations personnelles (nom, adresse e-mail et adresse) afin de traiter les commandes et de livrer les produits.",
      "Vos informations ne seront pas partagées avec des tiers, sauf dans la mesure nécessaire à l’exécution de votre commande.",
      "Vos données sont conservées de manière sécurisée et vous pouvez demander leur suppression à tout moment en nous contactant.",
      "En créant un compte, vous acceptez de recevoir des e-mails de confirmation de commande et de notification d’expédition.",
      "Tous les achats sont définitifs, sauf si le produit est défectueux ou ne correspond pas à sa description.",
      "Pour les produits numériques, aucun remboursement n’est effectué une fois le contenu livré.",
      "Pour les produits physiques, contactez-nous dans un délai de 7 jours après réception en cas de problème.",
    ],
    agreeCheck: "J’ai lu et j’accepte la Politique de confidentialité et les Conditions d’utilisation.",
    createAccount: "Créer un compte",
    creating: "Création du compte...",
    doneTitle: "Vérifiez votre boîte e-mail",
    doneBody1: "Nous avons envoyé un lien de confirmation à",
    backToShop: "Retour à la boutique",
    errMismatch: "Les mots de passe ne correspondent pas",
    errShort: "Le mot de passe doit contenir au moins 8 caractères",
    errDuplicate: "Cette adresse e-mail est déjà enregistrée. Connectez-vous plutôt.",
    prefixAt: "@",
  },
  de: {
    alreadyHave: "Sie haben bereits ein Konto? Anmelden",
    title: "Konto erstellen",
    steps: {
      account: "Kontoinformationen",
      profile: "Profil",
      address: "Adresse",
      agree: "Datenschutzerklärung",
    },
    email: "E-Mail-Adresse",
    password: "Passwort",
    passwordNote: "Mindestens 8 Zeichen",
    passwordConfirm: "Passwort bestätigen",
    passwordConfirmNote: "Passwort bestätigen",
    next: "Weiter",
    back: "Zurück",
    lastName: "Nachname",
    firstName: "Vorname",
    userId: "Benutzer-ID",
    userIdNote: "Optional. Wenn Sie dieses Feld leer lassen, wird Ihnen eine anonyme ID zugewiesen. Sie können sie später ändern.",
    postalCode: "Postleitzahl",
    prefecture: "Präfektur",
    city: "Stadt / Gemeinde",
    address1: "Adresse (Zeile 1)",
    address2: "Adresse (Zeile 2)",
    address2Note: "optional",
    country: "Land",
    search: "Suchen",
    skip: "Überspringen (nur digital)",
    privacyTitle: "Datenschutzerklärung / Nutzungsbedingungen",
    privacyBody: [
      "Dieser Shop erfasst Ihre persönlichen Daten (Name, E-Mail-Adresse und Adresse), um Bestellungen zu bearbeiten und Produkte zu liefern.",
      "Ihre Daten werden nicht an Dritte weitergegeben, außer soweit dies zur Erfüllung Ihrer Bestellung erforderlich ist.",
      "Ihre Daten werden sicher gespeichert, und Sie können jederzeit deren Löschung beantragen, indem Sie uns kontaktieren.",
      "Mit der Erstellung eines Kontos erklären Sie sich damit einverstanden, E-Mails zur Bestellbestätigung und Versandbenachrichtigung zu erhalten.",
      "Alle Käufe sind endgültig, es sei denn, das Produkt ist fehlerhaft oder entspricht nicht der Beschreibung.",
      "Bei digitalen Produkten erfolgt nach der Lieferung der Inhalte keine Rückerstattung.",
      "Bei physischen Produkten kontaktieren Sie uns bitte innerhalb von 7 Tagen nach Erhalt, falls ein Problem auftritt.",
    ],
    agreeCheck: "Ich habe die Datenschutzerklärung und die Nutzungsbedingungen gelesen und akzeptiere sie.",
    createAccount: "Konto erstellen",
    creating: "Konto wird erstellt...",
    doneTitle: "Bitte prüfen Sie Ihr E-Mail-Postfach",
    doneBody1: "Wir haben einen Bestätigungslink gesendet an",
    backToShop: "Zurück zum Shop",
    errMismatch: "Die Passwörter stimmen nicht überein",
    errShort: "Das Passwort muss mindestens 8 Zeichen enthalten",
    errDuplicate: "Diese E-Mail-Adresse ist bereits registriert. Bitte melden Sie sich stattdessen an.",
    prefixAt: "@",
  },
  it: {
    alreadyHave: "Hai già un account? Accedi",
    title: "Crea un account",
    steps: {
      account: "Informazioni sull’account",
      profile: "Profilo",
      address: "Indirizzo",
      agree: "Informativa sulla privacy",
    },
    email: "Indirizzo e-mail",
    password: "Password",
    passwordNote: "Almeno 8 caratteri",
    passwordConfirm: "Conferma password",
    passwordConfirmNote: "Conferma password",
    next: "Avanti",
    back: "Indietro",
    lastName: "Cognome",
    firstName: "Nome",
    userId: "ID utente",
    userIdNote: "Facoltativo. Se lasci questo campo vuoto, ti verrà assegnato un ID anonimo. Potrai modificarlo in seguito.",
    postalCode: "Codice postale",
    prefecture: "Prefettura",
    city: "Città / Comune",
    address1: "Indirizzo (riga 1)",
    address2: "Indirizzo (riga 2)",
    address2Note: "facoltativo",
    country: "Paese",
    search: "Cerca",
    skip: "Salta (solo digitale)",
    privacyTitle: "Informativa sulla privacy / Termini di utilizzo",
    privacyBody: [
      "Questo negozio raccoglie i tuoi dati personali (nome, indirizzo e-mail e indirizzo) per elaborare gli ordini e consegnare i prodotti.",
      "I tuoi dati non saranno ceduti a terzi, salvo quanto necessario per evadere il tuo ordine.",
      "I tuoi dati sono conservati in modo sicuro e puoi richiederne la cancellazione in qualsiasi momento contattandoci.",
      "Creando un account accetti di ricevere e-mail di conferma dell’ordine e di notifica della spedizione.",
      "Tutti gli acquisti sono definitivi, salvo che il prodotto sia difettoso o non conforme alla descrizione.",
      "Per i prodotti digitali non è previsto alcun rimborso dopo la consegna dei contenuti.",
      "Per i prodotti fisici, in caso di problemi contattaci entro 7 giorni dalla ricezione.",
    ],
    agreeCheck: "Ho letto e accetto l’informativa sulla privacy e i termini di utilizzo.",
    createAccount: "Crea un account",
    creating: "Creazione dell’account...",
    doneTitle: "Controlla la tua casella e-mail",
    doneBody1: "Abbiamo inviato un link di conferma a",
    backToShop: "Torna al negozio",
    errMismatch: "Le password non coincidono",
    errShort: "La password deve contenere almeno 8 caratteri",
    errDuplicate: "Questo indirizzo e-mail è già registrato. Accedi invece con il tuo account.",
    prefixAt: "@",
  },
  pt: {
    alreadyHave: "Já tem uma conta? Entrar",
    title: "Criar uma conta",
    steps: {
      account: "Informações da conta",
      profile: "Perfil",
      address: "Endereço",
      agree: "Política de privacidade",
    },
    email: "Endereço de e-mail",
    password: "Senha",
    passwordNote: "Pelo menos 8 caracteres",
    passwordConfirm: "Confirmar senha",
    passwordConfirmNote: "Confirmar senha",
    next: "Avançar",
    back: "Voltar",
    lastName: "Sobrenome",
    firstName: "Nome",
    userId: "ID do usuário",
    userIdNote: "Opcional. Se deixar este campo vazio, você receberá um ID anônimo. Poderá alterá-lo depois.",
    postalCode: "Código postal",
    prefecture: "Província",
    city: "Cidade / Município",
    address1: "Endereço (linha 1)",
    address2: "Endereço (linha 2)",
    address2Note: "opcional",
    country: "País",
    search: "Buscar",
    skip: "Pular (apenas digital)",
    privacyTitle: "Política de privacidade / Termos de uso",
    privacyBody: [
      "Esta loja coleta seus dados pessoais (nome, endereço de e-mail e endereço) para processar pedidos e entregar produtos.",
      "Seus dados não serão cedidos a terceiros, exceto quando necessário para processar seu pedido.",
      "Seus dados são armazenados com segurança e você pode solicitar sua exclusão a qualquer momento entrando em contato conosco.",
      "Ao criar uma conta, você aceita receber e-mails de confirmação de pedido e de notificação de envio.",
      "Todas as compras são definitivas, exceto se o produto estiver com defeito ou não estiver de acordo com a descrição.",
      "Para produtos digitais, não há reembolso após a entrega do conteúdo.",
      "Para produtos físicos, em caso de problemas, entre em contato em até 7 dias após o recebimento.",
    ],
    agreeCheck: "Li e aceito a política de privacidade e os termos de uso.",
    createAccount: "Criar uma conta",
    creating: "Criando a conta...",
    doneTitle: "Verifique seu e-mail",
    doneBody1: "Enviamos um link de confirmação para",
    backToShop: "Voltar à loja",
    errMismatch: "As senhas não coincidem",
    errShort: "A senha deve ter pelo menos 8 caracteres",
    errDuplicate: "Este endereço de e-mail já está registrado. Entre com sua conta.",
    prefixAt: "@",
  },
  nl: {
    alreadyHave: "Heb je al een account? Inloggen",
    title: "Account aanmaken",
    steps: {
      account: "Accountgegevens",
      profile: "Profiel",
      address: "Adres",
      agree: "Privacybeleid",
    },
    email: "E-mailadres",
    password: "Wachtwoord",
    passwordNote: "Minimaal 8 tekens",
    passwordConfirm: "Wachtwoord bevestigen",
    passwordConfirmNote: "Wachtwoord bevestigen",
    next: "Volgende",
    back: "Terug",
    lastName: "Achternaam",
    firstName: "Voornaam",
    userId: "Gebruikers-ID",
    userIdNote: "Optioneel. Als je dit veld leeg laat, krijg je een anonieme ID. Je kunt deze later wijzigen.",
    postalCode: "Postcode",
    prefecture: "Provincie",
    city: "Stad / gemeente",
    address1: "Adres (regel 1)",
    address2: "Adres (regel 2)",
    address2Note: "optioneel",
    country: "Land",
    search: "Zoeken",
    skip: "Overslaan (alleen digitaal)",
    privacyTitle: "Privacybeleid / Gebruiksvoorwaarden",
    privacyBody: [
      "Deze winkel verzamelt je persoonsgegevens (naam, e-mailadres en adres) om bestellingen te verwerken en producten te leveren.",
      "Je gegevens worden niet aan derden verstrekt, behalve wanneer nodig om je bestelling te verwerken.",
      "Je gegevens worden veilig opgeslagen en je kunt op elk moment om verwijdering vragen door contact met ons op te nemen.",
      "Door een account aan te maken ga je akkoord met het ontvangen van e-mails met bestelbevestigingen en verzendmeldingen.",
      "Alle aankopen zijn definitief, tenzij het product defect is of niet overeenkomt met de beschrijving.",
      "Voor digitale producten is er geen terugbetaling na levering van de inhoud.",
      "Neem bij problemen met fysieke producten binnen 7 dagen na ontvangst contact op.",
    ],
    agreeCheck: "Ik heb het privacybeleid en de gebruiksvoorwaarden gelezen en ga ermee akkoord.",
    createAccount: "Account aanmaken",
    creating: "Account aanmaken...",
    doneTitle: "Controleer je e-mail",
    doneBody1: "We hebben een bevestigingslink gestuurd naar",
    backToShop: "Terug naar winkel",
    errMismatch: "Wachtwoorden komen niet overeen",
    errShort: "Wachtwoord moet minimaal 8 tekens bevatten",
    errDuplicate: "Dit e-mailadres is al geregistreerd. Log in met je account.",
    prefixAt: "@",
  },
  ko: {
    alreadyHave: "이미 계정이 있으신가요? 로그인",
    title: "계정 만들기",
    steps: {
      account: "계정 정보",
      profile: "프로필",
      address: "주소",
      agree: "개인정보처리방침",
    },
    email: "이메일 주소",
    password: "비밀번호",
    passwordNote: "8자 이상",
    passwordConfirm: "비밀번호 확인",
    passwordConfirmNote: "비밀번호를 다시 입력해 주세요",
    next: "다음",
    back: "뒤로",
    lastName: "성",
    firstName: "이름",
    userId: "사용자 ID",
    userIdNote: "선택 사항입니다. 비워 두면 익명 ID가 부여되며, 나중에 변경할 수 있습니다.",
    postalCode: "우편번호",
    prefecture: "도도부현",
    city: "시/군/구",
    address1: "주소 1",
    address2: "주소 2",
    address2Note: "선택 사항",
    country: "국가",
    search: "검색",
    skip: "건너뛰기 (디지털 상품만)",
    privacyTitle: "개인정보처리방침 / 이용약관",
    privacyBody: [
      "이 숍은 주문 처리와 상품 전달을 위해 개인정보(이름, 이메일 주소, 주소)를 수집합니다.",
      "주문 처리에 필요한 경우를 제외하고, 수집한 정보를 제3자에게 제공하지 않습니다.",
      "정보는 안전하게 보관되며, 문의해 주시면 언제든지 삭제를 요청하실 수 있습니다.",
      "계정을 만들면 주문 확인 및 배송 안내 이메일을 받는 데 동의하는 것으로 간주합니다.",
      "상품에 결함이 있거나 설명과 다른 경우를 제외하고, 모든 구매는 확정됩니다.",
      "디지털 상품은 콘텐츠 전달 후 환불되지 않습니다.",
      "실물 상품에 문제가 있는 경우 수령 후 7일 이내에 문의해 주세요.",
    ],
    agreeCheck: "개인정보처리방침과 이용약관을 읽고 동의합니다.",
    createAccount: "계정 만들기",
    creating: "계정 만드는 중...",
    doneTitle: "이메일을 확인해 주세요",
    doneBody1: "확인 링크를 다음 주소로 보냈습니다:",
    backToShop: "숍으로 돌아가기",
    errMismatch: "비밀번호가 일치하지 않습니다",
    errShort: "비밀번호는 8자 이상이어야 합니다",
    errDuplicate: "이미 등록된 이메일 주소입니다. 계정으로 로그인해 주세요.",
    prefixAt: "@",
  },
  ar: {
    alreadyHave: "لديك حساب بالفعل؟ سجّل الدخول",
    title: "إنشاء حساب",
    steps: {
      account: "معلومات الحساب",
      profile: "الملف الشخصي",
      address: "العنوان",
      agree: "سياسة الخصوصية",
    },
    email: "عنوان البريد الإلكتروني",
    password: "كلمة المرور",
    passwordNote: "8 أحرف على الأقل",
    passwordConfirm: "تأكيد كلمة المرور",
    passwordConfirmNote: "أعد إدخال كلمة المرور",
    next: "التالي",
    back: "رجوع",
    lastName: "اسم العائلة",
    firstName: "الاسم الأول",
    userId: "معرّف المستخدم",
    userIdNote: "اختياري. إذا تركته فارغًا فسيتم تعيين معرّف مجهول، ويمكنك تغييره لاحقًا.",
    postalCode: "الرمز البريدي",
    prefecture: "المحافظة",
    city: "المدينة",
    address1: "العنوان 1",
    address2: "العنوان 2",
    address2Note: "اختياري",
    country: "الدولة",
    search: "بحث",
    skip: "تخطي (للمنتجات الرقمية فقط)",
    privacyTitle: "سياسة الخصوصية / شروط الاستخدام",
    privacyBody: [
      "يجمع هذا المتجر المعلومات الشخصية (الاسم، عنوان البريد الإلكتروني، العنوان) لمعالجة الطلبات وتسليم المنتجات.",
      "لا نقدم المعلومات المجموعة إلى أطراف ثالثة إلا عند الحاجة لمعالجة الطلب.",
      "تُحفظ المعلومات بأمان، ويمكنك طلب حذفها في أي وقت عبر التواصل معنا.",
      "بإنشاء حساب، فإنك توافق على تلقي رسائل تأكيد الطلب وإشعارات الشحن.",
      "جميع عمليات الشراء نهائية، باستثناء الحالات التي يكون فيها المنتج معيبًا أو مختلفًا عن الوصف.",
      "المنتجات الرقمية غير قابلة للاسترداد بعد تسليم المحتوى.",
      "إذا واجهت مشكلة في منتج مادي، يرجى التواصل معنا خلال 7 أيام من الاستلام.",
    ],
    agreeCheck: "لقد قرأت سياسة الخصوصية وشروط الاستخدام وأوافق عليهما.",
    createAccount: "إنشاء حساب",
    creating: "جارٍ إنشاء الحساب...",
    doneTitle: "يرجى التحقق من بريدك الإلكتروني",
    doneBody1: "لقد أرسلنا رابط التأكيد إلى العنوان التالي:",
    backToShop: "العودة إلى المتجر",
    errMismatch: "كلمتا المرور غير متطابقتين",
    errShort: "يجب أن تكون كلمة المرور 8 أحرف على الأقل",
    errDuplicate: "عنوان البريد الإلكتروني هذا مسجل بالفعل. يرجى تسجيل الدخول إلى حسابك.",
    prefixAt: "@",
  },
  ru: {
    alreadyHave: "Уже есть аккаунт? Войдите",
    title: "Создать аккаунт",
    steps: {
      account: "Информация об аккаунте",
      profile: "Профиль",
      address: "Адрес",
      agree: "Политика конфиденциальности",
    },
    email: "Электронная почта",
    password: "Пароль",
    passwordNote: "от 8 символов",
    passwordConfirm: "Подтвердите пароль",
    passwordConfirmNote: "подтвердите пароль",
    next: "Далее",
    back: "Назад",
    lastName: "Фамилия",
    firstName: "Имя",
    userId: "ID пользователя",
    userIdNote: "Необязательно. Если оставить поле пустым, будет присвоен анонимный ID. Его можно изменить позже.",
    postalCode: "Почтовый индекс",
    prefecture: "Префектура / регион",
    city: "Город",
    address1: "Адрес, строка 1",
    address2: "Адрес, строка 2",
    address2Note: "необязательно",
    country: "Страна",
    search: "Поиск",
    skip: "Пропустить (только цифровые товары)",
    privacyTitle: "Политика конфиденциальности / Условия использования",
    privacyBody: [
      "Этот магазин собирает вашу личную информацию (имя, адрес электронной почты, адрес) для обработки заказов и доставки товаров.",
      "Ваша информация не будет передаваться третьим лицам, за исключением случаев, когда это необходимо для выполнения вашего заказа.",
      "Ваши данные хранятся в безопасности, и вы можете в любое время запросить их удаление, связавшись с нами.",
      "Создавая аккаунт, вы соглашаетесь получать письма с подтверждением заказа и уведомлениями об отправке.",
      "Все покупки являются окончательными, за исключением случаев, когда товар бракованный или не соответствует описанию.",
      "Для цифровых товаров возврат средств после доставки контента не предусмотрен.",
      "Если с физическим товаром возникла проблема, свяжитесь с нами в течение 7 дней после получения.",
    ],
    agreeCheck: "Я прочитал(а) и принимаю Политику конфиденциальности и Условия использования.",
    createAccount: "Создать аккаунт",
    creating: "Создание аккаунта...",
    doneTitle: "Проверьте почту",
    doneBody1: "Мы отправили ссылку для подтверждения на адрес",
    backToShop: "Назад в магазин",
    errMismatch: "Пароли не совпадают",
    errShort: "Пароль должен содержать не менее 8 символов",
    errDuplicate: "Этот адрес электронной почты уже зарегистрирован. Войдите в аккаунт.",
    prefixAt: "@",
  },
  tr: {
    alreadyHave: "Zaten hesabınız var mı? Giriş yapın",
    title: "Hesap Oluştur",
    steps: {
      account: "Hesap Bilgileri",
      profile: "Profil",
      address: "Adres",
      agree: "Gizlilik Politikası",
    },
    email: "E-posta",
    password: "Şifre",
    passwordNote: "8+ karakter",
    passwordConfirm: "Şifreyi Onayla",
    passwordConfirmNote: "şifreyi onaylayın",
    next: "İleri",
    back: "Geri",
    lastName: "Soyadı",
    firstName: "Ad",
    userId: "Kullanıcı Kimliği",
    userIdNote: "İsteğe bağlı. Boş bırakılırsa anonim bir kimlik atanır. Daha sonra değiştirilebilir.",
    postalCode: "Posta Kodu",
    prefecture: "İl / Bölge",
    city: "Şehir / İlçe",
    address1: "Adres Satırı 1",
    address2: "Adres Satırı 2",
    address2Note: "isteğe bağlı",
    country: "Ülke",
    search: "Ara",
    skip: "Atla (yalnızca dijital)",
    privacyTitle: "Gizlilik Politikası / Hizmet Şartları",
    privacyBody: [
      "Bu mağaza, siparişleri işlemek ve ürünleri teslim etmek amacıyla kişisel bilgilerinizi (ad, e-posta, adres) toplar.",
      "Bilgileriniz, siparişinizi yerine getirmek için gerekli olan durumlar dışında üçüncü kişilerle paylaşılmaz.",
      "Verileriniz güvenle saklanır ve bizimle iletişime geçerek istediğiniz zaman silinmesini talep edebilirsiniz.",
      "Hesap oluşturarak sipariş onayı ve kargo bildirimi e-postaları almayı kabul edersiniz.",
      "Ürün kusurlu olmadığı veya açıklamaya uymadığı sürece tüm satın alımlar kesindir.",
      "Dijital ürünlerde içerik teslim edildikten sonra iade yapılmaz.",
      "Fiziksel ürünlerde bir sorun olursa lütfen teslim aldıktan sonra 7 gün içinde bizimle iletişime geçin.",
    ],
    agreeCheck: "Gizlilik Politikasını ve Hizmet Şartlarını okudum ve kabul ediyorum.",
    createAccount: "Hesap Oluştur",
    creating: "Hesap oluşturuluyor...",
    doneTitle: "E-postanızı kontrol edin",
    doneBody1: "Onay bağlantısını şu adrese gönderdik:",
    backToShop: "Mağazaya Dön",
    errMismatch: "Şifreler eşleşmiyor",
    errShort: "Şifre en az 8 karakter olmalıdır",
    errDuplicate: "Bu e-posta zaten kayıtlı. Lütfen giriş yapın.",
    prefixAt: "@",
  },
  pl: {
    alreadyHave: "Masz już konto? Zaloguj się",
    title: "Utwórz konto",
    steps: {
      account: "Dane konta",
      profile: "Profil",
      address: "Adres",
      agree: "Polityka prywatności",
    },
    email: "E-mail",
    password: "Hasło",
    passwordNote: "co najmniej 8 znaków",
    passwordConfirm: "Potwierdź hasło",
    passwordConfirmNote: "potwierdź hasło",
    next: "Dalej",
    back: "Wstecz",
    lastName: "Nazwisko",
    firstName: "Imię",
    userId: "ID użytkownika",
    userIdNote: "Opcjonalnie. Jeśli pozostawisz to pole puste, zostanie przypisane anonimowe ID. Możesz je później zmienić.",
    postalCode: "Kod pocztowy",
    prefecture: "Prefektura",
    city: "Miasto / miejscowość",
    address1: "Adres, linia 1",
    address2: "Adres, linia 2",
    address2Note: "opcjonalnie",
    country: "Kraj",
    search: "Szukaj",
    skip: "Pomiń (tylko produkty cyfrowe)",
    privacyTitle: "Polityka prywatności / Regulamin",
    privacyBody: [
      "Ten sklep zbiera Twoje dane osobowe (imię i nazwisko, adres e-mail, adres) w celu realizacji zamówień i dostawy produktów.",
      "Twoje dane nie będą udostępniane osobom trzecim, z wyjątkiem sytuacji niezbędnych do realizacji zamówienia.",
      "Twoje dane są przechowywane w bezpieczny sposób i możesz w każdej chwili poprosić o ich usunięcie, kontaktując się z nami.",
      "Tworząc konto, wyrażasz zgodę na otrzymywanie e-maili z potwierdzeniem zamówienia i powiadomieniem o wysyłce.",
      "Wszystkie zakupy są ostateczne, chyba że produkt jest wadliwy lub niezgodny z opisem.",
      "W przypadku produktów cyfrowych zwrot nie jest możliwy po dostarczeniu treści.",
      "W przypadku produktów fizycznych skontaktuj się z nami w ciągu 7 dni od otrzymania, jeśli wystąpi problem.",
    ],
    agreeCheck: "Przeczytałem(-am) i akceptuję Politykę prywatności oraz Regulamin.",
    createAccount: "Utwórz konto",
    creating: "Tworzenie konta...",
    doneTitle: "Sprawdź swoją skrzynkę e-mail",
    doneBody1: "Wysłaliśmy link potwierdzający na adres",
    backToShop: "Wróć do sklepu",
    errMismatch: "Hasła nie są zgodne",
    errShort: "Hasło musi mieć co najmniej 8 znaków",
    errDuplicate: "Ten adres e-mail jest już zarejestrowany. Zaloguj się.",
    prefixAt: "@",
  },
  sv: {
    alreadyHave: "Har du redan ett konto? Logga in",
    title: "Skapa konto",
    steps: {
      account: "Kontouppgifter",
      profile: "Profil",
      address: "Adress",
      agree: "Integritetspolicy",
    },
    email: "E-post",
    password: "Lösenord",
    passwordNote: "minst 8 tecken",
    passwordConfirm: "Bekräfta lösenord",
    passwordConfirmNote: "bekräfta lösenordet",
    next: "Nästa",
    back: "Tillbaka",
    lastName: "Efternamn",
    firstName: "Förnamn",
    userId: "Användar-ID",
    userIdNote: "Valfritt. Om du lämnar fältet tomt tilldelas ett anonymt ID. Du kan ändra det senare.",
    postalCode: "Postnummer",
    prefecture: "Prefektur",
    city: "Stad / ort",
    address1: "Adressrad 1",
    address2: "Adressrad 2",
    address2Note: "valfritt",
    country: "Land",
    search: "Sök",
    skip: "Hoppa över (endast digitala produkter)",
    privacyTitle: "Integritetspolicy / Villkor",
    privacyBody: [
      "Denna butik samlar in dina personuppgifter (namn, e-postadress, adress) för att behandla beställningar och leverera produkter.",
      "Dina uppgifter delas inte med tredje part, utom när det är nödvändigt för att fullfölja beställningen.",
      "Dina uppgifter lagras säkert och du kan när som helst begära att de raderas genom att kontakta oss.",
      "Genom att skapa ett konto samtycker du till att få e-post med orderbekräftelse och leveransavisering.",
      "Alla köp är slutgiltiga, såvida inte produkten är defekt eller inte motsvarar beskrivningen.",
      "För digitala produkter är återbetalning inte möjlig efter att innehållet har levererats.",
      "För fysiska produkter, kontakta oss inom 7 dagar efter mottagandet om det uppstår problem.",
    ],
    agreeCheck: "Jag har läst och accepterar integritetspolicyn och villkoren.",
    createAccount: "Skapa konto",
    creating: "Skapar konto...",
    doneTitle: "Kontrollera din inkorg",
    doneBody1: "Vi har skickat en bekräftelselänk till",
    backToShop: "Tillbaka till butiken",
    errMismatch: "Lösenorden matchar inte",
    errShort: "Lösenordet måste vara minst 8 tecken",
    errDuplicate: "Denna e-postadress är redan registrerad. Logga in.",
    prefixAt: "@",
  },
  da: {
    alreadyHave: "Har du allerede en konto? Log ind",
    title: "Opret konto",
    steps: {
      account: "Kontooplysninger",
      profile: "Profil",
      address: "Adresse",
      agree: "Privatlivspolitik",
    },
    email: "E-mail",
    password: "Adgangskode",
    passwordNote: "mindst 8 tegn",
    passwordConfirm: "Bekræft adgangskode",
    passwordConfirmNote: "bekræft adgangskoden",
    next: "Næste",
    back: "Tilbage",
    lastName: "Efternavn",
    firstName: "Fornavn",
    userId: "Bruger-ID",
    userIdNote: "Valgfrit. Hvis du lader feltet stå tomt, tildeles et anonymt ID. Du kan ændre det senere.",
    postalCode: "Postnummer",
    prefecture: "Præfektur",
    city: "By / sted",
    address1: "Adresselinje 1",
    address2: "Adresselinje 2",
    address2Note: "valgfrit",
    country: "Land",
    search: "Søg",
    skip: "Spring over (kun digitale produkter)",
    privacyTitle: "Privatlivspolitik / Vilkår",
    privacyBody: [
      "Denne butik indsamler dine personoplysninger (navn, e-mailadresse, adresse) for at behandle bestillinger og levere produkter.",
      "Dine oplysninger deles ikke med tredjeparter, undtagen når det er nødvendigt for at gennemføre bestillingen.",
      "Dine oplysninger opbevares sikkert, og du kan til enhver tid anmode om, at de slettes, ved at kontakte os.",
      "Ved at oprette en konto accepterer du at modtage e-mails med ordrebekræftelse og leveringsmeddelelse.",
      "Alle køb er endelige, medmindre produktet er defekt eller ikke svarer til beskrivelsen.",
      "For digitale produkter er refundering ikke mulig, efter at indholdet er leveret.",
      "For fysiske produkter skal du kontakte os inden for 7 dage efter modtagelsen, hvis der opstår problemer.",
    ],
    agreeCheck: "Jeg har læst og accepterer privatlivspolitikken og vilkårene.",
    createAccount: "Opret konto",
    creating: "Opretter konto...",
    doneTitle: "Tjek din indbakke",
    doneBody1: "Vi har sendt et bekræftelseslink til",
    backToShop: "Tilbage til butikken",
    errMismatch: "Adgangskoderne stemmer ikke overens",
    errShort: "Adgangskoden skal være mindst 8 tegn",
    errDuplicate: "Denne e-mailadresse er allerede registreret. Log ind.",
    prefixAt: "@",
  },
  fi: {
    alreadyHave: "Onko sinulla jo tili? Kirjaudu sisään",
    title: "Luo tili",
    steps: {
      account: "Tilin tiedot",
      profile: "Profiili",
      address: "Osoite",
      agree: "Tietosuojakäytäntö",
    },
    email: "Sähköposti",
    password: "Salasana",
    passwordNote: "vähintään 8 merkkiä",
    passwordConfirm: "Vahvista salasana",
    passwordConfirmNote: "vahvista salasana",
    next: "Seuraava",
    back: "Takaisin",
    lastName: "Sukunimi",
    firstName: "Etunimi",
    userId: "Käyttäjätunnus",
    userIdNote: "Valinnainen. Jos jätät kentän tyhjäksi, sinulle annetaan anonyymi tunnus. Voit muuttaa sitä myöhemmin.",
    postalCode: "Postinumero",
    prefecture: "Prefektuuri",
    city: "Kaupunki / paikkakunta",
    address1: "Osoiterivi 1",
    address2: "Osoiterivi 2",
    address2Note: "valinnainen",
    country: "Maa",
    search: "Hae",
    skip: "Ohita (vain digitaaliset tuotteet)",
    privacyTitle: "Tietosuojakäytäntö / Ehdot",
    privacyBody: [
      "Tämä kauppa kerää henkilötietojasi (nimi, sähköpostiosoite, osoite) tilausten käsittelyä ja tuotteiden toimittamista varten.",
      "Tietojasi ei jaeta kolmansille osapuolille paitsi silloin, kun se on tarpeen tilauksen toteuttamiseksi.",
      "Tietosi säilytetään turvallisesti, ja voit milloin tahansa pyytää niiden poistamista ottamalla meihin yhteyttä.",
      "Luomalla tilin hyväksyt tilausvahvistusten ja toimitusilmoitusten vastaanottamisen sähköpostitse.",
      "Kaikki ostokset ovat lopullisia, ellei tuote ole viallinen tai vastaa kuvausta.",
      "Digitaalisten tuotteiden osalta hyvitys ei ole mahdollista sisällön toimittamisen jälkeen.",
      "Fyysisten tuotteiden osalta ota meihin yhteyttä 7 päivän kuluessa vastaanottamisesta, jos ongelmia ilmenee.",
    ],
    agreeCheck: "Olen lukenut ja hyväksyn tietosuojakäytännön ja ehdot.",
    createAccount: "Luo tili",
    creating: "Luodaan tiliä...",
    doneTitle: "Tarkista sähköpostisi",
    doneBody1: "Olemme lähettäneet vahvistuslinkin osoitteeseen",
    backToShop: "Takaisin kauppaan",
    errMismatch: "Salasanat eivät täsmää",
    errShort: "Salasanan on oltava vähintään 8 merkkiä",
    errDuplicate: "Tämä sähköpostiosoite on jo rekisteröity. Kirjaudu sisään.",
    prefixAt: "@",
  },
  no: {
    alreadyHave: "Har du allerede en konto? Logg inn",
    title: "Opprett konto",
    steps: {
      account: "Kontoinformasjon",
      profile: "Profil",
      address: "Adresse",
      agree: "Personvernerklæring",
    },
    email: "E-post",
    password: "Passord",
    passwordNote: "minst 8 tegn",
    passwordConfirm: "Bekreft passord",
    passwordConfirmNote: "bekreft passordet",
    next: "Neste",
    back: "Tilbake",
    lastName: "Etternavn",
    firstName: "Fornavn",
    userId: "Bruker-ID",
    userIdNote: "Valgfritt. Hvis du lar feltet stå tomt, får du en anonym ID. Du kan endre den senere.",
    postalCode: "Postnummer",
    prefecture: "Prefektur",
    city: "By / sted",
    address1: "Adresselinje 1",
    address2: "Adresselinje 2",
    address2Note: "valgfritt",
    country: "Land",
    search: "Søk",
    skip: "Hopp over (kun digitale produkter)",
    privacyTitle: "Personvernerklæring / Vilkår",
    privacyBody: [
      "Denne butikken samler inn personopplysningene dine (navn, e-postadresse, adresse) for å behandle bestillinger og levere produkter.",
      "Opplysningene dine deles ikke med tredjeparter, unntatt når det er nødvendig for å fullføre bestillingen.",
      "Opplysningene dine oppbevares sikkert, og du kan når som helst be om at de slettes ved å kontakte oss.",
      "Ved å opprette en konto godtar du å motta e-poster med ordrebekreftelse og leveringsvarsel.",
      "Alle kjøp er endelige, med mindre produktet er defekt eller ikke samsvarer med beskrivelsen.",
      "For digitale produkter er refusjon ikke mulig etter at innholdet er levert.",
      "For fysiske produkter, kontakt oss innen 7 dager etter mottak hvis det oppstår problemer.",
    ],
    agreeCheck: "Jeg har lest og godtar personvernerklæringen og vilkårene.",
    createAccount: "Opprett konto",
    creating: "Oppretter konto...",
    doneTitle: "Sjekk innboksen din",
    doneBody1: "Vi har sendt en bekreftelseslenke til",
    backToShop: "Tilbake til butikken",
    errMismatch: "Passordene samsvarer ikke",
    errShort: "Passordet må være minst 8 tegn",
    errDuplicate: "Denne e-postadressen er allerede registrert. Logg inn.",
    prefixAt: "@",
  },
  hu: {
    alreadyHave: "Már van fiókod? Jelentkezz be",
    title: "Fiók létrehozása",
    steps: {
      account: "Fiókadatok",
      profile: "Profil",
      address: "Cím",
      agree: "Adatvédelmi nyilatkozat",
    },
    email: "E-mail",
    password: "Jelszó",
    passwordNote: "legalább 8 karakter",
    passwordConfirm: "Jelszó megerősítése",
    passwordConfirmNote: "erősítsd meg a jelszót",
    next: "Tovább",
    back: "Vissza",
    lastName: "Vezetéknév",
    firstName: "Keresztnév",
    userId: "Felhasználói azonosító",
    userIdNote: "Nem kötelező. Ha üresen hagyod, anonim azonosítót kapsz. Később módosíthatod.",
    postalCode: "Irányítószám",
    prefecture: "Prefektúra",
    city: "Város / település",
    address1: "Cím 1. sor",
    address2: "Cím 2. sor",
    address2Note: "nem kötelező",
    country: "Ország",
    search: "Keresés",
    skip: "Kihagyás (csak digitális termékek)",
    privacyTitle: "Adatvédelmi nyilatkozat / Feltételek",
    privacyBody: [
      "Ez a bolt személyes adataidat (név, e-mail-cím, cím) a rendelések feldolgozásához és a termékek kézbesítéséhez gyűjti.",
      "Adataidat nem osztjuk meg harmadik felekkel, kivéve, ha az a rendelés teljesítéséhez szükséges.",
      "Adataidat biztonságosan tároljuk, és bármikor kérheted törlésüket, ha kapcsolatba lépsz velünk.",
      "Fiók létrehozásával elfogadod, hogy rendelés-visszaigazoló és szállítási értesítő e-maileket kapj.",
      "Minden vásárlás végleges, kivéve, ha a termék hibás, vagy nem felel meg a leírásnak.",
      "Digitális termékek esetén a tartalom kézbesítése után visszatérítés nem lehetséges.",
      "Fizikai termékek esetén probléma esetén vedd fel velünk a kapcsolatot az átvételtől számított 7 napon belül.",
    ],
    agreeCheck: "Elolvastam és elfogadom az adatvédelmi nyilatkozatot és a feltételeket.",
    createAccount: "Fiók létrehozása",
    creating: "Fiók létrehozása...",
    doneTitle: "Ellenőrizd a postaládádat",
    doneBody1: "Megerősítő hivatkozást küldtünk a következő címre:",
    backToShop: "Vissza a boltba",
    errMismatch: "A jelszavak nem egyeznek",
    errShort: "A jelszónak legalább 8 karakter hosszúnak kell lennie",
    errDuplicate: "Ez az e-mail-cím már regisztrálva van. Jelentkezz be.",
    prefixAt: "@",
  },
  ro: {
    alreadyHave: "Ai deja un cont? Conectează-te",
    title: "Creează un cont",
    steps: {
      account: "Datele contului",
      profile: "Profil",
      address: "Adresă",
      agree: "Politica de confidențialitate",
    },
    email: "E-mail",
    password: "Parolă",
    passwordNote: "cel puțin 8 caractere",
    passwordConfirm: "Confirmă parola",
    passwordConfirmNote: "confirmă parola",
    next: "Continuă",
    back: "Înapoi",
    lastName: "Nume de familie",
    firstName: "Prenume",
    userId: "ID utilizator",
    userIdNote: "Opțional. Dacă îl lași gol, vei primi un ID anonim. Îl poți modifica mai târziu.",
    postalCode: "Cod poștal",
    prefecture: "Prefectură",
    city: "Oraș / localitate",
    address1: "Adresă, linia 1",
    address2: "Adresă, linia 2",
    address2Note: "opțional",
    country: "Țară",
    search: "Caută",
    skip: "Omite (doar produse digitale)",
    privacyTitle: "Politica de confidențialitate / Termeni",
    privacyBody: [
      "Acest magazin colectează datele tale personale (nume, adresă de e-mail, adresă) pentru procesarea comenzilor și livrarea produselor.",
      "Nu partajăm datele tale cu terți, cu excepția cazurilor necesare pentru îndeplinirea comenzii.",
      "Datele tale sunt stocate în siguranță și poți solicita ștergerea lor oricând, contactându-ne.",
      "Prin crearea unui cont, accepți să primești e-mailuri de confirmare a comenzii și de notificare a livrării.",
      "Toate achizițiile sunt finale, cu excepția cazului în care produsul este defect sau nu corespunde descrierii.",
      "Pentru produsele digitale, rambursarea nu este posibilă după livrarea conținutului.",
      "Pentru produsele fizice, dacă apare o problemă, contactează-ne în termen de 7 zile de la primire.",
    ],
    agreeCheck: "Am citit și accept politica de confidențialitate și termenii.",
    createAccount: "Creează un cont",
    creating: "Se creează contul...",
    doneTitle: "Verifică-ți căsuța de e-mail",
    doneBody1: "Am trimis un link de confirmare la:",
    backToShop: "Înapoi la magazin",
    errMismatch: "Parolele nu coincid",
    errShort: "Parola trebuie să aibă cel puțin 8 caractere",
    errDuplicate: "Această adresă de e-mail este deja înregistrată. Conectează-te.",
    prefixAt: "@",
  },
  sk: {
    alreadyHave: "Už máš účet? Prihlás sa",
    title: "Vytvoriť účet",
    steps: {
      account: "Údaje o účte",
      profile: "Profil",
      address: "Adresa",
      agree: "Zásady ochrany osobných údajov",
    },
    email: "E-mail",
    password: "Heslo",
    passwordNote: "aspoň 8 znakov",
    passwordConfirm: "Potvrď heslo",
    passwordConfirmNote: "potvrď heslo",
    next: "Pokračovať",
    back: "Späť",
    lastName: "Priezvisko",
    firstName: "Meno",
    userId: "ID používateľa",
    userIdNote: "Voliteľné. Ak ho necháš prázdne, dostaneš anonymné ID. Neskôr ho môžeš zmeniť.",
    postalCode: "PSČ",
    prefecture: "Prefektúra",
    city: "Mesto / obec",
    address1: "Adresa, riadok 1",
    address2: "Adresa, riadok 2",
    address2Note: "voliteľné",
    country: "Krajina",
    search: "Hľadať",
    skip: "Preskočiť (len digitálne produkty)",
    privacyTitle: "Zásady ochrany osobných údajov / Podmienky",
    privacyBody: [
      "Tento obchod zhromažďuje tvoje osobné údaje (meno, e-mailovú adresu, adresu) na spracovanie objednávok a doručenie produktov.",
      "Tvoje údaje nezdieľame s tretími stranami, okrem prípadov potrebných na vybavenie objednávky.",
      "Tvoje údaje sú bezpečne uložené a kedykoľvek nás môžeš kontaktovať so žiadosťou o ich vymazanie.",
      "Vytvorením účtu súhlasíš s prijímaním e-mailov s potvrdením objednávky a oznámením o doručení.",
      "Všetky nákupy sú konečné, okrem prípadu, keď je produkt poškodený alebo nezodpovedá popisu.",
      "Pri digitálnych produktoch nie je po doručení obsahu možné vrátenie peňazí.",
      "Pri fyzických produktoch nás v prípade problému kontaktuj do 7 dní od prijatia.",
    ],
    agreeCheck: "Prečítal som si zásady ochrany osobných údajov a podmienky a súhlasím s nimi.",
    createAccount: "Vytvoriť účet",
    creating: "Vytvára sa účet...",
    doneTitle: "Skontroluj si svoju e-mailovú schránku",
    doneBody1: "Potvrdzovací odkaz sme poslali na:",
    backToShop: "Späť do obchodu",
    errMismatch: "Heslá sa nezhodujú",
    errShort: "Heslo musí mať aspoň 8 znakov",
    errDuplicate: "Táto e-mailová adresa je už zaregistrovaná. Prihlás sa.",
    prefixAt: "@",
  },
  bg: {
    alreadyHave: "Вече имаш акаунт? Влез",
    title: "Създай акаунт",
    steps: {
      account: "Данни за акаунта",
      profile: "Профил",
      address: "Адрес",
      agree: "Политика за поверителност",
    },
    email: "Имейл",
    password: "Парола",
    passwordNote: "поне 8 знака",
    passwordConfirm: "Потвърди паролата",
    passwordConfirmNote: "потвърди паролата",
    next: "Продължи",
    back: "Назад",
    lastName: "Фамилия",
    firstName: "Име",
    userId: "ID на потребител",
    userIdNote: "По избор. Ако го оставиш празно, ще получиш анонимно ID. Можеш да го промениш по-късно.",
    postalCode: "Пощенски код",
    prefecture: "Префектура",
    city: "Град / населено място",
    address1: "Адрес, ред 1",
    address2: "Адрес, ред 2",
    address2Note: "по избор",
    country: "Държава",
    search: "Търси",
    skip: "Пропусни (само дигитални продукти)",
    privacyTitle: "Политика за поверителност / Условия",
    privacyBody: [
      "Този магазин събира личните ти данни (име, имейл адрес, адрес) за обработване на поръчки и доставка на продукти.",
      "Не споделяме данните ти с трети страни, освен когато е необходимо за изпълнение на поръчката.",
      "Данните ти се съхраняват сигурно и по всяко време можеш да се свържеш с нас с искане за изтриването им.",
      "Създавайки акаунт, се съгласяваш да получаваш имейли с потвърждение на поръчката и известие за доставка.",
      "Всички покупки са окончателни, освен ако продуктът е повреден или не съответства на описанието.",
      "При дигитални продукти не е възможно възстановяване на сумата след доставяне на съдържанието.",
      "При физически продукти се свържи с нас в рамките на 7 дни от получаването, ако има проблем.",
    ],
    agreeCheck: "Прочетох политиката за поверителност и условията и съм съгласен с тях.",
    createAccount: "Създай акаунт",
    creating: "Създаване на акаунт...",
    doneTitle: "Провери имейл кутията си",
    doneBody1: "Изпратихме връзка за потвърждение на:",
    backToShop: "Назад към магазина",
    errMismatch: "Паролите не съвпадат",
    errShort: "Паролата трябва да е поне 8 знака",
    errDuplicate: "Този имейл адрес вече е регистриран. Влез.",
    prefixAt: "@",
  },
  hr: {
    alreadyHave: "Već imaš račun? Prijavi se",
    title: "Stvori račun",
    steps: {
      account: "Podaci o računu",
      profile: "Profil",
      address: "Adresa",
      agree: "Pravila o privatnosti",
    },
    email: "E-pošta",
    password: "Lozinka",
    passwordNote: "najmanje 8 znakova",
    passwordConfirm: "Potvrdi lozinku",
    passwordConfirmNote: "potvrdi lozinku",
    next: "Nastavi",
    back: "Natrag",
    lastName: "Prezime",
    firstName: "Ime",
    userId: "ID korisnika",
    userIdNote: "Neobavezno. Ako ostaviš prazno, dobit ćeš anonimni ID. Možeš ga promijeniti kasnije.",
    postalCode: "Poštanski broj",
    prefecture: "Prefektura",
    city: "Grad / mjesto",
    address1: "Adresa, redak 1",
    address2: "Adresa, redak 2",
    address2Note: "neobavezno",
    country: "Država",
    search: "Traži",
    skip: "Preskoči (samo digitalni proizvodi)",
    privacyTitle: "Pravila o privatnosti / Uvjeti",
    privacyBody: [
      "Ova trgovina prikuplja tvoje osobne podatke (ime, adresa e-pošte, adresa) za obradu narudžbi i dostavu proizvoda.",
      "Tvoje podatke ne dijelimo s trećim stranama, osim kada je to potrebno za ispunjenje narudžbe.",
      "Tvoji se podaci pohranjuju sigurno i u bilo kojem trenutku možeš zatražiti njihovo brisanje.",
      "Stvaranjem računa pristaješ primati e-poštu s potvrdom narudžbe i obavijesti o dostavi.",
      "Sve su kupnje konačne, osim ako je proizvod oštećen ili ne odgovara opisu.",
      "Za digitalne proizvode povrat novca nije moguć nakon isporuke sadržaja.",
      "Za fizičke proizvode kontaktiraj nas u roku od 7 dana od primitka ako postoji problem.",
    ],
    agreeCheck: "Pročitao/pročitala sam pravila o privatnosti i uvjete i slažem se s njima.",
    createAccount: "Stvori račun",
    creating: "Stvaranje računa...",
    doneTitle: "Provjeri svoju pristiglu poštu",
    doneBody1: "Poslali smo poveznicu za potvrdu na:",
    backToShop: "Natrag u trgovinu",
    errMismatch: "Lozinke se ne podudaraju",
    errShort: "Lozinka mora imati najmanje 8 znakova",
    errDuplicate: "Ova je adresa e-pošte već registrirana. Prijavi se.",
    prefixAt: "@",
  },
  sl: {
    alreadyHave: "Že imaš račun? Prijavi se",
    title: "Ustvari račun",
    steps: {
      account: "Podatki o računu",
      profile: "Profil",
      address: "Naslov",
      agree: "Pravila o zasebnosti",
    },
    email: "E-pošta",
    password: "Geslo",
    passwordNote: "najmanj 8 znakov",
    passwordConfirm: "Potrdi geslo",
    passwordConfirmNote: "potrdi geslo",
    next: "Nadaljuj",
    back: "Nazaj",
    lastName: "Priimek",
    firstName: "Ime",
    userId: "ID uporabnika",
    userIdNote: "Neobvezno. Če pustiš prazno, boš prejel/prejela anonimni ID. Pozneje ga lahko spremeniš.",
    postalCode: "Poštna številka",
    prefecture: "Prefektura",
    city: "Mesto / kraj",
    address1: "Naslov, vrstica 1",
    address2: "Naslov, vrstica 2",
    address2Note: "neobvezno",
    country: "Država",
    search: "Išči",
    skip: "Preskoči (samo digitalni izdelki)",
    privacyTitle: "Pravila o zasebnosti / Pogoji",
    privacyBody: [
      "Ta trgovina zbira tvoje osebne podatke (ime, e-poštni naslov, naslov) za obdelavo naročil in dostavo izdelkov.",
      "Tvojih podatkov ne delimo s tretjimi osebami, razen kadar je to potrebno za izpolnitev naročila.",
      "Tvoji podatki so shranjeni varno in kadar koli lahko zahtevaš njihov izbris.",
      "Z ustvarjanjem računa se strinjaš s prejemanjem e-pošte s potrditvijo naročila in obvestil o dostavi.",
      "Vsi nakupi so dokončni, razen če je izdelek poškodovan ali ne ustreza opisu.",
      "Za digitalne izdelke vračilo denarja po dostavi vsebine ni mogoče.",
      "Za fizične izdelke nas v primeru težave kontaktiraj v 7 dneh od prejema.",
    ],
    agreeCheck: "Prebral/prebrala sem pravila o zasebnosti in pogoje ter se z njimi strinjam.",
    createAccount: "Ustvari račun",
    creating: "Ustvarjanje računa...",
    doneTitle: "Preveri svoj nabiralnik",
    doneBody1: "Povezavo za potrditev smo poslali na:",
    backToShop: "Nazaj v trgovino",
    errMismatch: "Gesli se ne ujemata",
    errShort: "Geslo mora imeti najmanj 8 znakov",
    errDuplicate: "Ta e-poštni naslov je že registriran. Prijavi se.",
    prefixAt: "@",
  },
  lt: {
    alreadyHave: "Jau turi paskyrą? Prisijunk",
    title: "Susikurti paskyrą",
    steps: {
      account: "Paskyros informacija",
      profile: "Profilis",
      address: "Adresas",
      agree: "Privatumo politika",
    },
    email: "El. paštas",
    password: "Slaptažodis",
    passwordNote: "bent 8 simboliai",
    passwordConfirm: "Patvirtinti slaptažodį",
    passwordConfirmNote: "patvirtink slaptažodį",
    next: "Tęsti",
    back: "Atgal",
    lastName: "Pavardė",
    firstName: "Vardas",
    userId: "Vartotojo ID",
    userIdNote: "Neprivaloma. Palikus tuščią, gausi anoniminį ID. Vėliau jį galėsi pakeisti.",
    postalCode: "Pašto kodas",
    prefecture: "Prefektūra",
    city: "Miestas / vietovė",
    address1: "Adresas, 1 eilutė",
    address2: "Adresas, 2 eilutė",
    address2Note: "neprivaloma",
    country: "Šalis",
    search: "Ieškoti",
    skip: "Praleisti (tik skaitmeninės prekės)",
    privacyTitle: "Privatumo politika / Sąlygos",
    privacyBody: [
      "Ši parduotuvė renka tavo asmens duomenis (vardą, el. pašto adresą, adresą) užsakymams apdoroti ir prekėms pristatyti.",
      "Tavo duomenimis nesidalijame su trečiosiomis šalimis, išskyrus kai tai būtina užsakymui įvykdyti.",
      "Tavo duomenys saugomi saugiai ir bet kada gali prašyti juos ištrinti.",
      "Susikurdamas (-a) paskyrą sutinki gauti el. laiškus su užsakymo patvirtinimu ir pristatymo pranešimus.",
      "Visi pirkiniai galutiniai, nebent prekė pažeista arba neatitinka aprašymo.",
      "Skaitmeninėms prekėms pinigai po turinio pristatymo negrąžinami.",
      "Dėl fizinių prekių, kilus problemai, susisiek su mumis per 7 dienas nuo gavimo.",
    ],
    agreeCheck: "Perskaičiau privatumo politiką ir sąlygas ir su jomis sutinku.",
    createAccount: "Susikurti paskyrą",
    creating: "Kuriama paskyra...",
    doneTitle: "Patikrink savo pašto dėžutę",
    doneBody1: "Patvirtinimo nuorodą išsiuntėme adresu:",
    backToShop: "Atgal į parduotuvę",
    errMismatch: "Slaptažodžiai nesutampa",
    errShort: "Slaptažodį turi sudaryti bent 8 simboliai",
    errDuplicate: "Šis el. pašto adresas jau registruotas. Prisijunk.",
    prefixAt: "@",
  },
  lv: {
    alreadyHave: "Jau ir konts? Piesakies",
    title: "Izveidot kontu",
    steps: {
      account: "Konta informācija",
      profile: "Profils",
      address: "Adrese",
      agree: "Privātuma politika",
    },
    email: "E-pasts",
    password: "Parole",
    passwordNote: "vismaz 8 rakstzīmes",
    passwordConfirm: "Apstiprināt paroli",
    passwordConfirmNote: "apstiprini paroli",
    next: "Turpināt",
    back: "Atpakaļ",
    lastName: "Uzvārds",
    firstName: "Vārds",
    userId: "Lietotāja ID",
    userIdNote: "Nav obligāti. Atstājot tukšu, saņemsi anonīmu ID. Vēlāk to varēsi mainīt.",
    postalCode: "Pasta indekss",
    prefecture: "Prefektūra",
    city: "Pilsēta / apdzīvotā vieta",
    address1: "Adrese, 1. rinda",
    address2: "Adrese, 2. rinda",
    address2Note: "nav obligāti",
    country: "Valsts",
    search: "Meklēt",
    skip: "Izlaist (tikai digitālās preces)",
    privacyTitle: "Privātuma politika / Noteikumi",
    privacyBody: [
      "Šis veikals vāc tavus personas datus (vārdu, e-pasta adresi, adresi), lai apstrādātu pasūtījumus un piegādātu preces.",
      "Mēs nedalāmies ar taviem datiem ar trešajām pusēm, izņemot gadījumus, kad tas nepieciešams pasūtījuma izpildei.",
      "Tavi dati tiek glabāti droši, un tu jebkurā laikā vari pieprasīt tos dzēst.",
      "Izveidojot kontu, tu piekrīti saņemt e-pastus ar pasūtījuma apstiprinājumu un piegādes paziņojumus.",
      "Visi pirkumi ir galīgi, ja vien prece nav bojāta vai neatbilst aprakstam.",
      "Par digitālajām precēm nauda pēc satura piegādes netiek atmaksāta.",
      "Par fiziskajām precēm problēmas gadījumā sazinies ar mums 7 dienu laikā pēc saņemšanas.",
    ],
    agreeCheck: "Esmu izlasījis (-usi) privātuma politiku un noteikumus un piekrītu tiem.",
    createAccount: "Izveidot kontu",
    creating: "Tiek veidots konts...",
    doneTitle: "Pārbaudi savu iesūtni",
    doneBody1: "Apstiprinājuma saiti nosūtījām uz adresi:",
    backToShop: "Atpakaļ uz veikalu",
    errMismatch: "Paroles nesakrīt",
    errShort: "Parolei jābūt vismaz 8 rakstzīmēm",
    errDuplicate: "Šī e-pasta adrese jau ir reģistrēta. Piesakies.",
    prefixAt: "@",
  },
};

export default function RegisterPage() {
  const router = useRouter();
  const { language: lang, localize} = useLanguage();
  const [step, setStep] = useState<Step>("account");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [displayId, setDisplayId] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [prefecture, setPrefecture] = useState("");
  const [city, setCity] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [postalLoading, setPostalLoading] = useState(false);
  const [country, setCountry] = useState("Japan");
  const [agreed, setAgreed] = useState(false);

  const c = t[lang];

  const fetchAddress = async () => {
    if (postalCode.length < 7) return;
    setPostalLoading(true);
    try {
      const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${postalCode}`);
      const data = await res.json();
      if (data.results?.[0]) {
        setPrefecture(data.results[0].address1);
        setCity(data.results[0].address2 + data.results[0].address3);
      }
    } catch {}
    setPostalLoading(false);
  };

  const handleRegister = async () => {
    if (!supabase || !agreed) return;
    setLoading(true);
    setError("");
    const { data, error: signUpError } = await supabase.auth.signUp({
      email, password,
      options: { emailRedirectTo: `${window.location.origin}/shop/auth/callback` },
    });
    if (signUpError) {
      const msg = signUpError.message;
      setError(msg.includes("already registered") || msg.includes("already been registered") || msg.includes("User already registered")
        ? c.errDuplicate : msg);
      setLoading(false); return;
    }
    if (data.user) {
      const finalDisplayId = displayId || `anon_${Math.random().toString(36).slice(2, 8)}`;
      await supabase.from("user_profiles").insert({
        id: data.user.id, display_id: finalDisplayId,
        last_name: lastName, first_name: firstName,
        postal_code: postalCode, prefecture, city,
        address_line1: addressLine1, address_line2: addressLine2, country,
        agreed_at: new Date().toISOString(),
      });
    }
    setStep("done");
    setLoading(false);
  };

  const LangToggle = () => <LanguageSwitcher />;

  if (step === "done") return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-5xl mb-6">&#10003;</div>
        <h1 className="text-2xl font-black mb-4">{c.doneTitle}</h1>
        <p className="text-gray-500 text-sm mb-8">
          {lang === "ja" ? <><strong>{email}</strong> {c.doneBody1}</> : lang === "zh" ? <>{c.doneBody1} <strong>{email}</strong></> : lang === "es" ? <>{c.doneBody1} <strong>{email}</strong>. Haz clic en el enlace para verificar tu cuenta.</> : lang === "fr" ? <>{c.doneBody1} <strong>{email}</strong>. Cliquez sur le lien pour vérifier votre compte.</> : lang === "de" ? <>{c.doneBody1} <strong>{email}</strong>. Klicken Sie auf den Link, um Ihr Konto zu bestätigen.</> : lang === "it" ? <>{c.doneBody1} <strong>{email}</strong>. Fai clic sul link per verificare il tuo account.</> : lang === "pt" ? <>{c.doneBody1} <strong>{email}</strong>. Clique no link para verificar sua conta.</> : lang === "nl" ? <>{c.doneBody1} <strong>{email}</strong>. Klik op de link om je account te verifiëren.</> : lang === "ko" ? <>{c.doneBody1} <strong>{email}</strong>. 계정을 인증하려면 링크를 클릭해 주세요.</> : lang === "ar" ? <>{c.doneBody1} <strong>{email}</strong>. يرجى النقر على الرابط للتحقق من حسابك.</> : lang === "hu" ? <>{c.doneBody1} <strong>{email}</strong>. Kattints a hivatkozásra a fiókod megerősítéséhez.</> : lang === "ro" ? <>{c.doneBody1} <strong>{email}</strong>. Dă clic pe link pentru a-ți confirma contul.</> : lang === "sk" ? <>{c.doneBody1} <strong>{email}</strong>. Klikni na odkaz a potvrď si účet.</> : lang === "bg" ? <>{c.doneBody1} <strong>{email}</strong>. Кликни на връзката и потвърди акаунта си.</> : lang === "hr" ? <>{c.doneBody1} <strong>{email}</strong>. Klikni poveznicu i potvrdi svoj račun.</> : lang === "sl" ? <>{c.doneBody1} <strong>{email}</strong>. Klikni povezavo in potrdi svoj račun.</> : lang === "lt" ? <>{c.doneBody1} <strong>{email}</strong>. Spustelėk nuorodą ir patvirtink savo paskyrą.</> : lang === "lv" ? <>{c.doneBody1} <strong>{email}</strong>. Noklikšķini uz saites un apstiprini savu kontu.</> : lang === "no" ? <>{c.doneBody1} <strong>{email}</strong>. Klikk på lenken for å bekrefte kontoen din.</> : lang === "fi" ? <>{c.doneBody1} <strong>{email}</strong>. Napsauta linkkiä vahvistaaksesi tilisi.</> : lang === "da" ? <>{c.doneBody1} <strong>{email}</strong>. Klik på linket for at verificere din konto.</> : lang === "sv" ? <>{c.doneBody1} <strong>{email}</strong>. Klicka på länken för att verifiera ditt konto.</> : lang === "pl" ? <>{c.doneBody1} <strong>{email}</strong>. Kliknij link, aby zweryfikować konto.</> : lang === "tr" ? <>{c.doneBody1} <strong>{email}</strong>. Hesabınızı doğrulamak için bağlantıya tıklayın.</> :lang === "ru" ? <>{c.doneBody1} <strong>{email}</strong>. Нажмите на ссылку, чтобы подтвердить аккаунт.</> :  <>{c.doneBody1} <strong>{email}</strong>. Please click the link to verify your account.</>}
        </p>
        <Link href={localize("/shop")} className="inline-block px-6 py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors">{c.backToShop}</Link>
      </div>
    </div>
  );

  const stepList: Step[] = ["account", "profile", "address", "agree"];
  const countries = ["Japan","United States","United Kingdom","Australia","Canada","France","Germany","Italy","Spain","Netherlands","Belgium","Singapore","China","South Korea","Taiwan","Hong Kong","Other"];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="flex items-center justify-between mb-6">
            <Link href={localize("/shop/auth/login")} className="text-sm text-gray-400 hover:text-black transition-colors">{c.alreadyHave}</Link>
            <LangToggle />
          </div>
          <h1 className="text-3xl font-black tracking-tight rtl:tracking-normaler">{c.title}</h1>
          <div className="flex items-center justify-center gap-2 mt-6">
            {stepList.map((s, i) => (
              <div key={s} className={`h-1.5 rounded-full transition-all ${step === s ? "w-8 bg-black" : stepList.indexOf(step) > i ? "w-4 bg-black/30" : "w-4 bg-black/10"}`} />
            ))}
          </div>
        </div>

        {step === "account" && (
          <div className="space-y-4">
            <h2 className="font-bold text-sm uppercase tracking-widest rtl:tracking-normal text-gray-500">{c.steps.account}</h2>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.email} *</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.password} *</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder={c.passwordNote} />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.passwordConfirm} *</label>
              <input type="password" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder={c.passwordConfirmNote} />
            </div>
            {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>}
            <button onClick={() => {
              if (password !== passwordConfirm) { setError(c.errMismatch); return; }
              if (password.length < 8) { setError(c.errShort); return; }
              setError(""); setStep("profile");
            }} disabled={!email || !password || !passwordConfirm}
              className="w-full bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">{c.next}</button>
          </div>
        )}

        {step === "profile" && (
          <div className="space-y-4">
            <h2 className="font-bold text-sm uppercase tracking-widest rtl:tracking-normal text-gray-500">{c.steps.profile}</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.lastName} *</label>
                <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)}
                  className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder={lang === "ja" ? "山田" : lang === "zh" ? "王" : lang === "es" ? "García" : lang === "fr" ? "Dupont" : lang === "de" ? "Müller" : lang === "it" ? "Rossi" : lang === "pt" ? "Silva" : lang === "nl" ? "De Vries" : lang === "ko" ? "홍" : lang === "ar" ? "حسين" : lang === "hu" ? "Nagy" : lang === "ro" ? "Popescu" : lang === "sk" ? "Novák" : lang === "bg" ? "Иванов" : lang === "hr" ? "Horvat" : lang === "sl" ? "Novak" : lang === "lt" ? "Jonaitis" : lang === "lv" ? "Bērziņš" : lang === "no" ? "Hansen" : lang === "fi" ? "Virtanen" : lang === "da" ? "Jensen" : lang === "sv" ? "Svensson" : lang === "pl" ? "Kowalski" : lang === "tr" ? "Yılmaz" : lang === "ru" ? "Иванов" : "Yamada"} />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.firstName} *</label>
                <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder={lang === "ja" ? "太郎" : lang === "zh" ? "小明" : lang === "es" ? "María" : lang === "fr" ? "Marie" : lang === "de" ? "Anna" : lang === "it" ? "Giulia" : lang === "pt" ? "Maria" : lang === "nl" ? "Emma" : lang === "ko" ? "길동" : lang === "ar" ? "أحمد" : lang === "hu" ? "János" : lang === "ro" ? "Ion" : lang === "sk" ? "Ján" : lang === "bg" ? "Иван" : lang === "hr" ? "Ivan" : lang === "sl" ? "Janez" : lang === "lt" ? "Jonas" : lang === "lv" ? "Jānis" : lang === "no" ? "Ola" : lang === "fi" ? "Matti" : lang === "da" ? "Erik" : lang === "sv" ? "Erik" : lang === "pl" ? "Jan" : lang === "tr" ? "Ahmet" : lang === "ru" ? "Иван" : "Taro"} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.userId} <span className="normal-case font-normal text-gray-400">({lang === "ja" ? "任意" : lang === "zh" ? "可选" : lang === "es" ? "opcional" : lang === "fr" ? "facultatif" : lang === "de" ? "optional" : lang === "it" ? "facoltativo" : lang === "pt" ? "opcional" : lang === "nl" ? "optioneel" : lang === "ko" ? "선택 사항" : lang === "ar" ? "اختياري" : lang === "hu" ? "nem kötelező" : lang === "ro" ? "opțional" : lang === "sk" ? "voliteľné" : lang === "bg" ? "по избор" : lang === "hr" ? "neobavezno" : lang === "sl" ? "neobvezno" : lang === "lt" ? "neprivaloma" : lang === "lv" ? "nav obligāti" : lang === "no" ? "valgfritt" : lang === "fi" ? "valinnainen" : lang === "da" ? "valgfrit" : lang === "sv" ? "valfritt" : lang === "pl" ? "opcjonalnie" : lang === "tr" ? "isteğe bağlı" : lang === "ru" ? "необязательно" : "optional"})</span></label>
              <div className="flex items-center border border-black/20 rounded-xl overflow-hidden focus-within:border-black">
                <span className="px-3 text-gray-400 text-sm">{c.prefixAt}</span>
                <input type="text" value={displayId} onChange={(e) => setDisplayId(e.target.value.replace(/[^a-zA-Z0-9_]/g, ""))}
                  className="flex-1 px-2 py-3 text-sm focus:outline-none" placeholder="rt18fan" />
              </div>
              <p className="text-xs text-gray-400 mt-1">{c.userIdNote}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep("account")} className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold hover:border-black transition-colors">{c.back}</button>
              <button onClick={() => setStep("address")} disabled={!lastName || !firstName}
                className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">{c.next}</button>
            </div>
          </div>
        )}

        {step === "address" && (
          <div className="space-y-4">
            <h2 className="font-bold text-sm uppercase tracking-widest rtl:tracking-normal text-gray-500">{c.steps.address}</h2>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.postalCode} *</label>
              <div className="flex gap-2">
                <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 7))}
                  className="flex-1 border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="1234567" maxLength={7} />
                <button onClick={fetchAddress} disabled={postalCode.length < 7 || postalLoading}
                  className="px-4 py-3 bg-black text-white rounded-xl text-xs font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
                  {postalLoading ? "..." : c.search}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.prefecture} *</label>
              <input type="text" value={prefecture} onChange={(e) => setPrefecture(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="Tokyo" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.city} *</label>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="Shibuya-ku" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.address1} *</label>
              <input type="text" value={addressLine1} onChange={(e) => setAddressLine1(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="1-2-3 Shinjuku" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.address2} <span className="normal-case font-normal text-gray-400">({c.address2Note})</span></label>
              <input type="text" value={addressLine2} onChange={(e) => setAddressLine2(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="Room 101" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest rtl:tracking-normal text-gray-500 mb-2">{c.country} *</label>
              <select value={country} onChange={(e) => setCountry(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black bg-white">
                {countries.map((co) => <option key={co} value={co}>{co}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep("profile")} className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold hover:border-black transition-colors">{c.back}</button>
              <button onClick={() => setStep("agree")}
                className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold text-gray-400 hover:border-black hover:text-black transition-colors">
                {c.skip}
              </button>
              <button onClick={() => setStep("agree")} disabled={!postalCode || !prefecture || !city || !addressLine1}
                className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">{c.next}</button>
            </div>
          </div>
        )}

        {step === "agree" && (
          <div className="space-y-6">
            <h2 className="font-bold text-sm uppercase tracking-widest rtl:tracking-normal text-gray-500">{c.steps.agree}</h2>
            <div className="border border-black/10 rounded-2xl p-5 h-48 overflow-y-auto text-xs text-gray-600 leading-relaxed space-y-3">
              <p className="font-bold text-black">{c.privacyTitle}</p>
              {c.privacyBody.map((line, i) => <p key={i}>{line}</p>)}
            </div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 w-4 h-4 accent-black" />
              <span className="text-sm text-gray-700">{c.agreeCheck}</span>
            </label>
            {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>}
            <div className="flex gap-3">
              <button onClick={() => setStep("address")} className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold hover:border-black transition-colors">{c.back}</button>
              <button onClick={handleRegister} disabled={!agreed || loading}
                className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
                {loading ? c.creating : c.createAccount}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
