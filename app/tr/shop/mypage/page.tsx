import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "tr",
  title: "Hesabım | Mağaza | rt18_formula1",
  description: "Sipariş geçmişinizi ve illüstrasyon siparişlerinizin durumunu kontrol edin.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
