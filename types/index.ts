export type { Project, ProjectCaseStudy } from "./project";
export type {
  AboutContent,
  Certification,
  ContactContent,
  ExperienceItem,
  ResumeContent,
  TechCategory,
} from "./content";

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  author: {
    name: string;
    email: string;
    role: string;
  };
  social: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
};

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export type SectionProps = {
  id?: string;
  className?: string;
  children?: React.ReactNode;
  as?: "section" | "div";
  "aria-label"?: string;
};

export type ContainerProps = {
  className?: string;
  children: React.ReactNode;
  size?: "default" | "narrow" | "wide";
};

export type GlassCardProps = {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
};

export type GradientTextProps = {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
};

export type RevealProps = {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
};

export type MagneticButtonProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  asChild?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export type HomeSectionId =
  | "hero"
  | "featured-projects"
  | "about"
  | "experience"
  | "tech-arsenal"
  | "certifications"
  | "resume-preview"
  | "contact";
