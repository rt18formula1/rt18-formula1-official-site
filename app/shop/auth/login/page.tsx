"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { supabase } from "@/lib/supabaseClient";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const t = {
  ja: {
    back: "ショップに戻る",
    title: "ログイン",
    sub: "アカウントにサインイン",
    email: "メールアドレス",
    password: "パスワード",
    forgot: "忘れた場合",
    signIn: "サインイン",
    signingIn: "サインイン中...",
    noAccount: "アカウントがない場合は",
    createOne: "新規登録",
    resetTitle: "パスワードリセット",
    resetSub: "リセットリンクをメールで送信します",
    backToLogin: "ログインに戻る",
    resetSent: "リセットリンクを送信しました！",
    checkInbox: "に送信しました。メールボックスをご確認ください。",
    send: "送信する",
    sending: "送信中...",
    errCredentials: "メールアドレスまたはパスワードが違います。",
  },
  en: {
    back: "Back to Shop",
    title: "Login",
    sub: "Sign in to your account",
    email: "Email",
    password: "Password",
    forgot: "Forgot?",
    signIn: "Sign In",
    signingIn: "Signing in...",
    noAccount: "No account?",
    createOne: "Create one",
    resetTitle: "Reset Password",
    resetSub: "Enter your email to receive a reset link",
    backToLogin: "Back to Login",
    resetSent: "Reset link sent!",
    checkInbox: "Check your inbox.",
    send: "Send Reset Link",
    sending: "Sending...",
    errCredentials: "Incorrect email or password.",
  },
  zh: {
    back: "返回商店",
    title: "登录",
    sub: "登录您的账户",
    email: "邮箱地址",
    password: "密码",
    forgot: "忘记密码？",
    signIn: "登录",
    signingIn: "登录中...",
    noAccount: "还没有账户？",
    createOne: "立即注册",
    resetTitle: "重置密码",
    resetSub: "输入邮箱，我们将发送重置链接",
    backToLogin: "返回登录",
    resetSent: "重置链接已发送！",
    checkInbox: "请查收您的邮箱。",
    send: "发送重置链接",
    sending: "发送中...",
    errCredentials: "邮箱地址或密码不正确。",
  },
  es: {
    back: "Volver a la tienda",
    title: "Iniciar sesión",
    sub: "Inicia sesión en tu cuenta",
    email: "Correo electrónico",
    password: "Contraseña",
    forgot: "¿La olvidaste?",
    signIn: "Iniciar sesión",
    signingIn: "Iniciando sesión...",
    noAccount: "¿No tienes cuenta?",
    createOne: "Crear una",
    resetTitle: "Restablecer contraseña",
    resetSub: "Introduce tu correo para recibir un enlace de restablecimiento",
    backToLogin: "Volver a iniciar sesión",
    resetSent: "¡Enlace de restablecimiento enviado!",
    checkInbox: "Revisa tu bandeja de entrada.",
    send: "Enviar enlace de restablecimiento",
    sending: "Enviando...",
    errCredentials: "Correo electrónico o contraseña incorrectos.",
  },
  fr: {
    back: "Retour à la boutique",
    title: "Se connecter",
    sub: "Connectez-vous à votre compte",
    email: "Adresse e-mail",
    password: "Mot de passe",
    forgot: "Mot de passe oublié ?",
    signIn: "Se connecter",
    signingIn: "Connexion en cours...",
    noAccount: "Vous n’avez pas de compte ?",
    createOne: "En créer un",
    resetTitle: "Réinitialiser le mot de passe",
    resetSub: "Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation",
    backToLogin: "Retour à la connexion",
    resetSent: "Lien de réinitialisation envoyé !",
    checkInbox: "Vérifiez votre boîte de réception.",
    send: "Envoyer le lien de réinitialisation",
    sending: "Envoi en cours...",
    errCredentials: "Adresse e-mail ou mot de passe incorrect.",
  },
  de: {
    back: "Zurück zum Shop",
    title: "Anmelden",
    sub: "Melden Sie sich bei Ihrem Konto an",
    email: "E-Mail-Adresse",
    password: "Passwort",
    forgot: "Passwort vergessen?",
    signIn: "Anmelden",
    signingIn: "Anmeldung läuft...",
    noAccount: "Noch kein Konto?",
    createOne: "Konto erstellen",
    resetTitle: "Passwort zurücksetzen",
    resetSub: "Geben Sie Ihre E-Mail-Adresse ein, um einen Link zum Zurücksetzen zu erhalten",
    backToLogin: "Zurück zur Anmeldung",
    resetSent: "Link zum Zurücksetzen gesendet!",
    checkInbox: "Bitte prüfen Sie Ihr Postfach.",
    send: "Link zum Zurücksetzen senden",
    sending: "Wird gesendet...",
    errCredentials: "E-Mail-Adresse oder Passwort ist falsch.",
  },
  it: {
    back: "Torna al negozio",
    title: "Accedi",
    sub: "Accedi al tuo account",
    email: "Indirizzo e-mail",
    password: "Password",
    forgot: "Password dimenticata?",
    signIn: "Accedi",
    signingIn: "Accesso in corso...",
    noAccount: "Non hai ancora un account?",
    createOne: "Crea un account",
    resetTitle: "Reimposta la password",
    resetSub: "Inserisci il tuo indirizzo e-mail per ricevere un link di reimpostazione",
    backToLogin: "Torna all’accesso",
    resetSent: "Link di reimpostazione inviato!",
    checkInbox: "Controlla la tua casella di posta.",
    send: "Invia link di reimpostazione",
    sending: "Invio in corso...",
    errCredentials: "Indirizzo e-mail o password errati.",
  },
  pt: {
    back: "Voltar à loja",
    title: "Entrar",
    sub: "Entre na sua conta",
    email: "Endereço de e-mail",
    password: "Senha",
    forgot: "Esqueceu a senha?",
    signIn: "Entrar",
    signingIn: "Entrando...",
    noAccount: "Ainda não tem uma conta?",
    createOne: "Criar uma conta",
    resetTitle: "Redefinir a senha",
    resetSub: "Insira seu endereço de e-mail para receber um link de redefinição",
    backToLogin: "Voltar ao login",
    resetSent: "Link de redefinição enviado!",
    checkInbox: "Verifique sua caixa de entrada.",
    send: "Enviar link de redefinição",
    sending: "Enviando...",
    errCredentials: "Endereço de e-mail ou senha incorretos.",
  },
  nl: {
    back: "Terug naar winkel",
    title: "Inloggen",
    sub: "Log in op je account",
    email: "E-mailadres",
    password: "Wachtwoord",
    forgot: "Wachtwoord vergeten?",
    signIn: "Inloggen",
    signingIn: "Inloggen...",
    noAccount: "Nog geen account?",
    createOne: "Account aanmaken",
    resetTitle: "Wachtwoord opnieuw instellen",
    resetSub: "Voer je e-mailadres in om een herstellink te ontvangen",
    backToLogin: "Terug naar inloggen",
    resetSent: "Herstellink verzonden!",
    checkInbox: "Controleer je inbox.",
    send: "Herstellink verzenden",
    sending: "Verzenden...",
    errCredentials: "Onjuist e-mailadres of wachtwoord.",
  },
  ko: {
    back: "숍으로 돌아가기",
    title: "로그인",
    sub: "계정에 로그인",
    email: "이메일 주소",
    password: "비밀번호",
    forgot: "비밀번호를 잊으셨나요?",
    signIn: "로그인",
    signingIn: "로그인 중...",
    noAccount: "아직 계정이 없으신가요?",
    createOne: "계정 만들기",
    resetTitle: "비밀번호 재설정",
    resetSub: "재설정 링크를 받을 이메일 주소를 입력해 주세요",
    backToLogin: "로그인으로 돌아가기",
    resetSent: "재설정 링크를 보냈습니다!",
    checkInbox: "받은편지함을 확인해 주세요.",
    send: "재설정 링크 보내기",
    sending: "전송 중...",
    errCredentials: "이메일 주소 또는 비밀번호가 올바르지 않습니다.",
  },
  ar: {
    back: "العودة إلى المتجر",
    title: "تسجيل الدخول",
    sub: "تسجيل الدخول إلى حسابك",
    email: "عنوان البريد الإلكتروني",
    password: "كلمة المرور",
    forgot: "هل نسيت كلمة المرور؟",
    signIn: "تسجيل الدخول",
    signingIn: "جارٍ تسجيل الدخول...",
    noAccount: "ليس لديك حساب بعد؟",
    createOne: "إنشاء حساب",
    resetTitle: "إعادة تعيين كلمة المرور",
    resetSub: "أدخل عنوان بريدك الإلكتروني لتلقي رابط إعادة التعيين",
    backToLogin: "العودة إلى تسجيل الدخول",
    resetSent: "تم إرسال رابط إعادة التعيين!",
    checkInbox: "يرجى التحقق من بريدك الوارد.",
    send: "إرسال رابط إعادة التعيين",
    sending: "جارٍ الإرسال...",
    errCredentials: "عنوان البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  },
  ru: {
    back: "Назад в магазин",
    title: "Вход",
    sub: "Войдите в свой аккаунт",
    email: "Электронная почта",
    password: "Пароль",
    forgot: "Забыли пароль?",
    signIn: "Войти",
    signingIn: "Вход...",
    noAccount: "Нет аккаунта?",
    createOne: "Зарегистрироваться",
    resetTitle: "Сброс пароля",
    resetSub: "Введите адрес электронной почты, чтобы получить ссылку для сброса пароля",
    backToLogin: "Назад ко входу",
    resetSent: "Ссылка для сброса отправлена!",
    checkInbox: "Проверьте свой почтовый ящик.",
    send: "Отправить ссылку для сброса",
    sending: "Отправка...",
    errCredentials: "Неверный адрес электронной почты или пароль.",
  },
  tr: {
    back: "Mağazaya Dön",
    title: "Giriş Yap",
    sub: "Hesabınıza giriş yapın",
    email: "E-posta",
    password: "Şifre",
    forgot: "Unuttunuz mu?",
    signIn: "Giriş Yap",
    signingIn: "Giriş yapılıyor...",
    noAccount: "Hesabınız yok mu?",
    createOne: "Hesap oluşturun",
    resetTitle: "Şifreyi Sıfırla",
    resetSub: "Sıfırlama bağlantısı almak için e-postanızı girin",
    backToLogin: "Girişe Dön",
    resetSent: "Sıfırlama bağlantısı gönderildi!",
    checkInbox: "Gelen kutunuzu kontrol edin.",
    send: "Sıfırlama Bağlantısı Gönder",
    sending: "Gönderiliyor...",
    errCredentials: "E-posta veya şifre hatalı.",
  },
  pl: {
    back: "Wróć do sklepu",
    title: "Logowanie",
    sub: "Zaloguj się na swoje konto",
    email: "E-mail",
    password: "Hasło",
    forgot: "Nie pamiętasz hasła?",
    signIn: "Zaloguj się",
    signingIn: "Logowanie...",
    noAccount: "Nie masz konta?",
    createOne: "Utwórz konto",
    resetTitle: "Resetowanie hasła",
    resetSub: "Podaj adres e-mail, aby otrzymać link do resetowania hasła",
    backToLogin: "Wróć do logowania",
    resetSent: "Link do resetowania hasła został wysłany!",
    checkInbox: "Sprawdź swoją skrzynkę e-mail.",
    send: "Wyślij link do resetowania",
    sending: "Wysyłanie...",
    errCredentials: "Nieprawidłowy adres e-mail lub hasło.",
  },
  sv: {
    back: "Tillbaka till butiken",
    title: "Logga in",
    sub: "Logga in på ditt konto",
    email: "E-post",
    password: "Lösenord",
    forgot: "Glömt lösenordet?",
    signIn: "Logga in",
    signingIn: "Loggar in...",
    noAccount: "Har du inget konto än?",
    createOne: "Skapa konto",
    resetTitle: "Återställ lösenord",
    resetSub: "Ange din e-postadress för att få en återställningslänk",
    backToLogin: "Tillbaka till inloggningen",
    resetSent: "Återställningslänken har skickats!",
    checkInbox: "Kontrollera din inkorg.",
    send: "Skicka återställningslänk",
    sending: "Skickar...",
    errCredentials: "Felaktig e-postadress eller felaktigt lösenord.",
  },
  da: {
    back: "Tilbage til butikken",
    title: "Log ind",
    sub: "Log ind på din konto",
    email: "E-mail",
    password: "Adgangskode",
    forgot: "Glemt adgangskoden?",
    signIn: "Log ind",
    signingIn: "Logger ind...",
    noAccount: "Har du ikke en konto endnu?",
    createOne: "Opret konto",
    resetTitle: "Nulstil adgangskode",
    resetSub: "Indtast din e-mailadresse for at få et link til nulstilling",
    backToLogin: "Tilbage til login",
    resetSent: "Linket til nulstilling er sendt!",
    checkInbox: "Tjek din indbakke.",
    send: "Send link til nulstilling",
    sending: "Sender...",
    errCredentials: "Forkert e-mailadresse eller adgangskode.",
  },
  fi: {
    back: "Takaisin kauppaan",
    title: "Kirjaudu sisään",
    sub: "Kirjaudu tilillesi",
    email: "Sähköposti",
    password: "Salasana",
    forgot: "Unohditko salasanasi?",
    signIn: "Kirjaudu sisään",
    signingIn: "Kirjaudutaan sisään...",
    noAccount: "Eikö sinulla ole vielä tiliä?",
    createOne: "Luo tili",
    resetTitle: "Nollaa salasana",
    resetSub: "Syötä sähköpostiosoitteesi saadaksesi nollauslinkin",
    backToLogin: "Takaisin kirjautumiseen",
    resetSent: "Nollauslinkki on lähetetty!",
    checkInbox: "Tarkista sähköpostisi.",
    send: "Lähetä nollauslinkki",
    sending: "Lähetetään...",
    errCredentials: "Virheellinen sähköpostiosoite tai salasana.",
  },
  no: {
    back: "Tilbake til butikken",
    title: "Logg inn",
    sub: "Logg inn på kontoen din",
    email: "E-post",
    password: "Passord",
    forgot: "Glemt passordet?",
    signIn: "Logg inn",
    signingIn: "Logger inn...",
    noAccount: "Har du ikke en konto ennå?",
    createOne: "Opprett konto",
    resetTitle: "Tilbakestill passord",
    resetSub: "Skriv inn e-postadressen din for å få en lenke for tilbakestilling",
    backToLogin: "Tilbake til innlogging",
    resetSent: "Lenken for tilbakestilling er sendt!",
    checkInbox: "Sjekk innboksen din.",
    send: "Send lenke for tilbakestilling",
    sending: "Sender...",
    errCredentials: "Feil e-postadresse eller passord.",
  },
  hu: {
    back: "Vissza a boltba",
    title: "Bejelentkezés",
    sub: "Jelentkezz be a fiókodba",
    email: "E-mail",
    password: "Jelszó",
    forgot: "Elfelejtetted a jelszavad?",
    signIn: "Bejelentkezés",
    signingIn: "Bejelentkezés...",
    noAccount: "Még nincs fiókod?",
    createOne: "Fiók létrehozása",
    resetTitle: "Jelszó visszaállítása",
    resetSub: "Add meg az e-mail-címedet a visszaállítási hivatkozáshoz",
    backToLogin: "Vissza a bejelentkezéshez",
    resetSent: "A visszaállítási hivatkozást elküldtük!",
    checkInbox: "Ellenőrizd a postaládádat.",
    send: "Visszaállítási hivatkozás küldése",
    sending: "Küldés...",
    errCredentials: "Hibás e-mail-cím vagy jelszó.",
  },
  ro: {
    back: "Înapoi la magazin",
    title: "Conectare",
    sub: "Conectează-te la contul tău",
    email: "E-mail",
    password: "Parolă",
    forgot: "Ai uitat parola?",
    signIn: "Conectare",
    signingIn: "Se conectează...",
    noAccount: "Nu ai cont?",
    createOne: "Creează un cont",
    resetTitle: "Resetare parolă",
    resetSub: "Introdu adresa de e-mail pentru linkul de resetare",
    backToLogin: "Înapoi la conectare",
    resetSent: "Linkul de resetare a fost trimis!",
    checkInbox: "Verifică-ți căsuța de e-mail.",
    send: "Trimite linkul de resetare",
    sending: "Se trimite...",
    errCredentials: "Adresă de e-mail sau parolă incorectă.",
  },
  sk: {
    back: "Späť do obchodu",
    title: "Prihlásenie",
    sub: "Prihlás sa do svojho účtu",
    email: "E-mail",
    password: "Heslo",
    forgot: "Zabudol si heslo?",
    signIn: "Prihlásenie",
    signingIn: "Prihlasuje sa...",
    noAccount: "Nemáš účet?",
    createOne: "Vytvoriť účet",
    resetTitle: "Obnovenie hesla",
    resetSub: "Zadaj e-mailovú adresu pre odkaz na obnovenie hesla",
    backToLogin: "Späť na prihlásenie",
    resetSent: "Odkaz na obnovenie hesla bol odoslaný!",
    checkInbox: "Skontroluj si svoju e-mailovú schránku.",
    send: "Odoslať odkaz na obnovenie hesla",
    sending: "Odosiela sa...",
    errCredentials: "Nesprávna e-mailová adresa alebo heslo.",
  },
  bg: {
    back: "Назад към магазина",
    title: "Вход",
    sub: "Влез в акаунта си",
    email: "Имейл",
    password: "Парола",
    forgot: "Забравена парола?",
    signIn: "Вход",
    signingIn: "Влизане...",
    noAccount: "Нямаш акаунт?",
    createOne: "Създай акаунт",
    resetTitle: "Възстановяване на парола",
    resetSub: "Въведи имейл адреса си за връзка за възстановяване на паролата",
    backToLogin: "Назад към входа",
    resetSent: "Връзката за възстановяване на паролата беше изпратена!",
    checkInbox: "Провери имейл кутията си.",
    send: "Изпрати връзка за възстановяване на паролата",
    sending: "Изпраща се...",
    errCredentials: "Неправилен имейл адрес или парола.",
  },
  hr: {
    back: "Natrag u trgovinu",
    title: "Prijava",
    sub: "Prijavi se na svoj račun",
    email: "E-pošta",
    password: "Lozinka",
    forgot: "Zaboravljena lozinka?",
    signIn: "Prijava",
    signingIn: "Prijava u tijeku...",
    noAccount: "Nemaš račun?",
    createOne: "Stvori račun",
    resetTitle: "Oporavak lozinke",
    resetSub: "Unesi svoju adresu e-pošte za poveznicu za oporavak lozinke",
    backToLogin: "Natrag na prijavu",
    resetSent: "Poveznica za oporavak lozinke je poslana!",
    checkInbox: "Provjeri svoju pristiglu poštu.",
    send: "Pošalji poveznicu za oporavak lozinke",
    sending: "Šalje se...",
    errCredentials: "Netočna adresa e-pošte ili lozinka.",
  },
  sl: {
    back: "Nazaj v trgovino",
    title: "Prijava",
    sub: "Prijavi se v svoj račun",
    email: "E-pošta",
    password: "Geslo",
    forgot: "Pozabljeno geslo?",
    signIn: "Prijava",
    signingIn: "Prijava v teku...",
    noAccount: "Nimaš računa?",
    createOne: "Ustvari račun",
    resetTitle: "Obnovitev gesla",
    resetSub: "Vnesi svoj e-poštni naslov za povezavo za obnovitev gesla",
    backToLogin: "Nazaj na prijavo",
    resetSent: "Povezava za obnovitev gesla je poslana!",
    checkInbox: "Preveri svoj nabiralnik.",
    send: "Pošlji povezavo za obnovitev gesla",
    sending: "Pošiljanje...",
    errCredentials: "Napačen e-poštni naslov ali geslo.",
  },
  lt: {
    back: "Atgal į parduotuvę",
    title: "Prisijungimas",
    sub: "Prisijunk prie savo paskyros",
    email: "El. paštas",
    password: "Slaptažodis",
    forgot: "Pamiršai slaptažodį?",
    signIn: "Prisijungimas",
    signingIn: "Prisijungiama...",
    noAccount: "Neturi paskyros?",
    createOne: "Susikurti paskyrą",
    resetTitle: "Slaptažodžio atkūrimas",
    resetSub: "Įvesk savo el. pašto adresą slaptažodžio atkūrimo nuorodai gauti",
    backToLogin: "Atgal į prisijungimą",
    resetSent: "Slaptažodžio atkūrimo nuoroda išsiųsta!",
    checkInbox: "Patikrink savo pašto dėžutę.",
    send: "Siųsti slaptažodžio atkūrimo nuorodą",
    sending: "Siunčiama...",
    errCredentials: "Neteisingas el. pašto adresas arba slaptažodis.",
  },
  lv: {
    back: "Atpakaļ uz veikalu",
    title: "Pieteikšanās",
    sub: "Piesakies savā kontā",
    email: "E-pasts",
    password: "Parole",
    forgot: "Aizmirsi paroli?",
    signIn: "Pieteikšanās",
    signingIn: "Notiek pieteikšanās...",
    noAccount: "Nav konta?",
    createOne: "Izveidot kontu",
    resetTitle: "Paroles atiestatīšana",
    resetSub: "Ievadi savu e-pasta adresi, lai saņemtu paroles atiestatīšanas saiti",
    backToLogin: "Atpakaļ uz pieteikšanos",
    resetSent: "Paroles atiestatīšanas saite ir nosūtīta!",
    checkInbox: "Pārbaudi savu iesūtni.",
    send: "Sūtīt paroles atiestatīšanas saiti",
    sending: "Tiek sūtīts...",
    errCredentials: "Nepareiza e-pasta adrese vai parole.",
  },
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/shop";
  const { language: lang, localize} = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);

  const c = t[lang];

  const handleLogin = async () => {
    if (!supabase || !email || !password) return;
    setLoading(true);
    setError("");
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      setError(authError.message.includes("Invalid login credentials") ? c.errCredentials : authError.message);
      setLoading(false);
    } else {
      router.push(next);
    }
  };

  const handleReset = async () => {
    if (!supabase || !resetEmail) return;
    setResetLoading(true);
    await supabase.auth.resetPasswordForEmail(resetEmail, {
      redirectTo: window.location.origin + "/shop/auth/reset",
    });
    setResetSent(true);
    setResetLoading(false);
  };

  const LangToggle = () => <LanguageSwitcher />;

  if (showReset) return (
    <div className="w-full max-w-md">
      <div className="mb-10 text-center">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => { setShowReset(false); setResetSent(false); }}
            className="text-sm text-gray-400 hover:text-black transition-colors">
            <span className="inline-block rtl:-scale-x-100">←</span> {c.backToLogin}
          </button>
          <LangToggle />
        </div>
        <h1 className="text-3xl font-black tracking-tight rtl:tracking-normaler">{c.resetTitle}</h1>
        <p className="text-gray-500 text-sm mt-2">{c.resetSub}</p>
      </div>
      {resetSent ? (
        <div className="text-center p-8 bg-green-50 border border-green-100 rounded-2xl">
          <div className="text-3xl mb-3">✉️</div>
          <p className="font-bold text-green-800">{c.resetSent}</p>
          <p className="text-sm text-green-600 mt-1"><strong>{resetEmail}</strong> {c.checkInbox}</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.email}</label>
            <input type="email" value={resetEmail} onChange={e => setResetEmail(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleReset()}
              className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
              placeholder="your@email.com" />
          </div>
          <button onClick={handleReset} disabled={resetLoading || !resetEmail}
            className="w-full bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
            {resetLoading ? c.sending : c.send}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full max-w-md">
      <div className="mb-10 text-center">
        <div className="flex items-center justify-between mb-6">
          <Link href={localize("/shop")} className="text-sm text-gray-400 hover:text-black transition-colors">
            <span className="inline-block rtl:-scale-x-100">←</span> {c.back}
          </Link>
          <LangToggle />
        </div>
        <h1 className="text-3xl font-black tracking-tight rtl:tracking-normaler">{c.title}</h1>
        <p className="text-gray-500 text-sm mt-2">{c.sub}</p>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400 mb-2">{c.email}</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
            placeholder="your@email.com" autoComplete="email" />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-black uppercase tracking-widest rtl:tracking-normal text-gray-400">{c.password}</label>
            <button onClick={() => { setShowReset(true); setResetEmail(email); }}
              className="text-[10px] font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-widest rtl:tracking-normal">
              {c.forgot}
            </button>
          </div>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
            className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
            placeholder="••••••••" autoComplete="current-password" />
        </div>
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-bold text-red-600">{error}</div>
        )}
        <button onClick={handleLogin} disabled={loading || !email || !password}
          className="w-full bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50 active:scale-[0.98]">
          {loading ? c.signingIn : c.signIn}
        </button>
        <div className="text-center pt-4">
          <p className="text-sm text-gray-500">
            {c.noAccount}{" "}
            <Link href={localize("/shop/auth/register")} className="font-bold text-black hover:underline">{c.createOne}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <Suspense fallback={<div className="animate-pulse w-80 h-60 bg-gray-100 rounded-2xl" />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
