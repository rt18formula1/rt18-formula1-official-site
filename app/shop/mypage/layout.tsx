import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "ja",
  title: "マイページ｜ショップ｜rt18_formula1",
  description: "注文履歴やコミッションの状況を確認できるマイページです。",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
