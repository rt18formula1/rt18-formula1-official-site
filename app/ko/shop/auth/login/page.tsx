import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "ko",
  title: "로그인 | 숍 | rt18_formula1",
  description: "rt18_formula1 숍에 로그인합니다.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
