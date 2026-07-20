import { getFeaturedProjects } from "@/lib/projects";

export type { ProjectListItem as ProjectCardData } from "@/types/project";

export const heroPlaceholder = {
  greeting: "Hi,",
  intro: "I'm Anusha Nayak.",
  role: "Computer Science Graduate | Cloud & AI Enthusiast",
  taglineLine1: "Building intelligent solutions",
  taglineLine2: "with AI, Cloud & DevOps.",
  opportunityBadge: "Open to Full-Time Opportunities",
  primaryCta: { label: "View My Work", href: "/#featured-projects" },
  secondaryCta: { label: "Download Resume", href: "/resume.pdf" },
};

export const featuredProjectShowcase = {
  projects: getFeaturedProjects(),
};

export const projectsPlaceholder = featuredProjectShowcase.projects;

export const experiencePlaceholder = [
  {
    id: "1",
    role: "DevOps Intern",
    company: "Beulix Solutions Pvt Ltd",
    period: "Jan 2026 — May 2026",
    description:
      "Built CI/CD pipelines with Jenkins, Docker, and AWS EKS — enabling GitOps deployments through Argo CD and GitHub Actions.",
  },
  {
    id: "2",
    role: "Artificial Intelligence Intern",
    company: "Edutainer",
    period: "Feb 2026 — May 2026",
    description:
      "Applied machine learning and generative AI concepts through prompt engineering, LLM experimentation, and real-world problem solving.",
  },
];

export const techPlaceholder = [
  {
    category: "Frontend",
    items: ["React", "Figma"],
  },
  {
    category: "Backend",
    items: ["Python", "FastAPI", "Flask"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Docker", "Kubernetes", "Jenkins", "Argo CD"],
  },
  {
    category: "Data & AI",
    items: ["PostgreSQL", "MongoDB", "Machine Learning", "LLMs"],
  },
];
