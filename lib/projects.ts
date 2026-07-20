import {
  projectCaseStudies,
  projectCaseStudyMap,
  projects,
} from "@/content/projects";
import type { ProjectCaseStudy, ProjectListItem } from "@/types/project";

export function getAllProjects(): ProjectListItem[] {
  return projects;
}

export function getFeaturedProjects(): ProjectListItem[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectListItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectCaseStudy(slug: string): ProjectCaseStudy | undefined {
  return projectCaseStudyMap[slug];
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

export function getFeaturedProjectCards(): ProjectListItem[] {
  return getFeaturedProjects();
}

export { projectCaseStudies };
