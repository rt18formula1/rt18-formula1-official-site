import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "ar",
  title: "الأخبار | rt18_formula1",
  description: "أحدث أخبار الفورمولا 1 ونتائج السباقات والترتيب من rt18_formula1. تُنشر المقالات أصلًا باليابانية.",
});

export { default } from "@/app/news/page";
