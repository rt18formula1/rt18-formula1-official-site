import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "ja",
  title: "ログイン｜ショップ｜rt18_formula1",
  description: "rt18_formula1ショップのログインページです。",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
