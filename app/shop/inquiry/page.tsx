import { localizedMetadata } from "@/lib/i18n-metadata";
import { InquiryClient } from "@/components/shop/inquiry-client";

export const metadata = localizedMetadata({
  path: "/shop/inquiry",
  language: "ja",
  title: "お問い合わせ｜ショップ｜rt18_formula1",
  description: "ショップの商品やご注文に関するお問い合わせフォームです。",
});

export default function InquiryPage() {
  return <InquiryClient />;
}
