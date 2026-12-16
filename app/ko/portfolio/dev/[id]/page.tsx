import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "ko",
    title: "개발 프로젝트 | 포트폴리오 | rt18_formula1",
    description: "rt18_formula1의 개발 프로젝트입니다.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
