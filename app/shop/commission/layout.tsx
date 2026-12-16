import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/commission",
  language: "ja",
  title: "イラストコミッション｜ショップ｜rt18_formula1",
  description: "F1オリジナルイラストのオーダーメイド依頼ページです。",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
