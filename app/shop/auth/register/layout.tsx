import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "ja",
  title: "新規登録｜ショップ｜rt18_formula1",
  description: "rt18_formula1ショップの新規登録ページです。",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
