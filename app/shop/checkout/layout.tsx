import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "ja",
  title: "チェックアウト｜ショップ｜rt18_formula1",
  description: "rt18_formula1ショップの購入手続きページです。",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
