import {
  Brain,
  Briefcase,
  GraduationCap,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type TimelineMilestone = {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  icon: LucideIcon;
  align: "left" | "right";
};

export const experienceTimeline: TimelineMilestone[] = [
  {
    id: "education",
    title: "Bachelor of Engineering",
    subtitle: "Computer Science & Engineering • Sahyadri College",
    period: "2022 — 2026",
    description:
      "Built a strong foundation in software engineering, data structures, cloud computing, databases, AI, and full-stack development while leading academic and practical engineering projects.",
    icon: GraduationCap,
    align: "left",
  },
  {
    id: "devops-internship",
    title: "DevOps Intern",
    subtitle: "Beulix Solutions Pvt. Ltd.",
    period: "Jan 2026 — May 2026",
    description:
      "Designed and automated production-grade CI/CD pipelines using Jenkins, Docker, Kubernetes, AWS EKS, Helm, Argo CD, GitHub Actions, and SonarQube, enabling reliable cloud deployments through GitOps practices.",
    icon: Briefcase,
    align: "right",
  },
  {
    id: "ai-internship",
    title: "AI Intern",
    subtitle: "Edutainer",
    period: "Feb 2026 — May 2026",
    description:
      "Worked on Machine Learning and Generative AI applications involving prompt engineering, LLM experimentation, intelligent automation, and AI-powered solution development.",
    icon: Brain,
    align: "left",
  },
  {
    id: "whats-next",
    title: "What's Next",
    subtitle: "Open to Full-Time Opportunities",
    period: "2026 →",
    description:
      "Graduating with hands-on experience in Cloud, DevOps, AI, and Full-Stack Development, and actively seeking opportunities to build impactful software products while continuously learning and growing as an engineer.",
    icon: Sparkles,
    align: "right",
  },
];

export const TIMELINE_PATH =
  "M 200 48 C 200 100, 72 120, 72 200 C 72 280, 328 300, 328 380 C 328 460, 72 480, 72 560 C 72 620, 328 640, 328 672";

export const TIMELINE_NODE_POSITIONS = [
  { x: 200, y: 48 },
  { x: 72, y: 200 },
  { x: 328, y: 380 },
  { x: 72, y: 560 },
] as const;
