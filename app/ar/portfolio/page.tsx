import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "ar",
  title: "معرض الأعمال | rt18_formula1",
  description: "معرض رسومات معجبي F1 والرسومات من rt18_formula1.",
});

export { default } from "@/app/portfolio/page";
