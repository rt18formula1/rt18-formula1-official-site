import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout/success",
  language: "ja",
  title: "ご注文ありがとうございました｜ショップ｜rt18_formula1",
  description: "ご注文を受け付けました。",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
