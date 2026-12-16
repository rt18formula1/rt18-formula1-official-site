import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "zh",
    title: "开发项目｜作品集｜rt18_formula1",
    description: "rt18_formula1 的开发项目。",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
