import { MOCK_DEV_PROJECT } from "@/lib/dev-project/mock";
import { DevProjectDetailClient } from "@/components/dev-project/dev-project-detail-client";
import { notFound } from "next/navigation";
import type { DeveloperProject } from "@/types/dev-project";
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/i18n-metadata";

const ALL_DEV_PROJECTS: DeveloperProject[] = [MOCK_DEV_PROJECT];

export async function generateStaticParams() {
  return ALL_DEV_PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = ALL_DEV_PROJECTS.find((p) => p.id === id);
  if (!project) return {};
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "ja",
    title: `${project.projectName} | Developer Project | rt18_formula1`,
    description: project.shortDescription,
    image: project.mainVisualUrl,
  });
}

export default async function DevProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = ALL_DEV_PROJECTS.find((p) => p.id === id);
  if (!project) notFound();
  return <DevProjectDetailClient project={project!} />;
}
