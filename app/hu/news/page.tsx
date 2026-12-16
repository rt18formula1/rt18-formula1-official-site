import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "hu",
  title: "Hírek | rt18_formula1",
  description: "A legfrissebb Forma–1-hírek, futameredmények és bajnoki állások az rt18_formula1-től. A cikkek eredetileg japánul jelennek meg.",
});

export { default } from "@/app/news/page";
