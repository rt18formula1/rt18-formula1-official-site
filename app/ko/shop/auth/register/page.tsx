import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "ko",
  title: "계정 만들기 | 숍 | rt18_formula1",
  description: "rt18_formula1 숍 계정을 만듭니다.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
