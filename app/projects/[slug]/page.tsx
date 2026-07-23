import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCaseStudyView } from "@/components/project/case-study/project-case-study-view";
import { getProjectGalleryImages } from "@/lib/project-output";
import { getAllProjectSlugs, getProjectCaseStudy } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.heroTitleLines.join(" · "),
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);

  if (!project) {
    notFound();
  }

  const galleryImages =
    project.galleryImages ??
    (project.showGallery && project.galleryFolder
      ? getProjectGalleryImages(project.galleryFolder, project.heroTitleLines[0])
      : []);

  return (
    <ProjectCaseStudyView project={project} galleryImages={galleryImages} />
  );
}
