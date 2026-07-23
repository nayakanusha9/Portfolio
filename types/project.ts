export type ProjectIllustration =
  | "arthomax-hero"
  | "azure-deployment";

export type ProjectDiagram = "azure-deployment" | "ai-pipeline";

export type ProjectTechCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Cloud"
  | "DevOps"
  | "AI"
  | "AI / ML";

export type ProjectTechItem = {
  name: string;
  iconKey: string;
};

export type ProjectTechStackGroup = {
  category: ProjectTechCategory;
  items: ProjectTechItem[];
};

export type ProjectArchitectureNode = {
  id: string;
  label: string;
  subtitle: string;
};

export type ProjectCardMedia =
  | { type: "illustration"; illustration: ProjectIllustration }
  | { type: "image"; src: string; alt: string };

export type ProjectArchitectureSection =
  | { type: "flow"; nodes: ProjectArchitectureNode[] }
  | { type: "diagram"; diagram: ProjectDiagram };

export type ProjectListItem = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  tags: string[];
  year: string;
  duration: string;
  cardMedia: ProjectCardMedia;
  gradient: string;
  imageAccent?: string;
  repoUrl?: string;
  featured: boolean;
};

export type ProjectChallengeSolution = {
  challenge: string;
  solution: string;
};

export type ProjectGalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectCaseStudy = ProjectListItem & {
  heroTitleLines: string[];
  galleryFolder?: string;
  galleryImages?: ProjectGalleryImage[];
  showGallery: boolean;
  showGitHub: boolean;
  showArchitecture?: boolean;
  showChallenges?: boolean;
  showLearnings?: boolean;
  detailRepoUrl?: string;
  overview: string;
  challengesSolutions: ProjectChallengeSolution[];
  learnings: string[];
  architecture: ProjectArchitectureSection;
  architectureSummary?: string;
  orbitalTech: ProjectTechItem[];
  /** @deprecated Use overview */
  projectSummary?: string;
  /** @deprecated Use galleryFolder */
  outputFolder?: string;
  keyFeatures?: string[];
  contributions?: string[];
  technicalHighlights?: string[];
};

/** @deprecated Use ProjectListItem */
export type Project = ProjectListItem;

/** @deprecated Use ProjectIllustration */
export type ProjectPreviewVariant = ProjectIllustration | "ai-traffic";
