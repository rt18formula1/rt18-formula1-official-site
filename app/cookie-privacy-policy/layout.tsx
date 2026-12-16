import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/cookie-privacy-policy",
  language: "ja",
  title: "プライバシーポリシー / Cookie ポリシー｜rt18_formula1",
  description: "rt18_formula1における個人情報とCookieの取扱いについて説明します。",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
