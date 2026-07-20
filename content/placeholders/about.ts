import {
  Briefcase,
  GraduationCap,
  MapPin,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type AboutInfoCard = {
  id: string;
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
};

export const aboutPlaceholder = {
  title: "About Me",
  introduction:
    "I'm a Computer Science engineer with hands-on experience across full-stack development, DevOps, and AI. I enjoy turning real-world problems into reliable software — whether that's shipping REST APIs, containerizing services on AWS, or exploring how generative AI can automate everyday workflows. I'm especially drawn to cloud-native systems, CI/CD automation, and building products that scale cleanly from prototype to production.",
  infoCards: [
    {
      id: "education",
      label: "Education",
      value: "B.E. Computer Science",
      detail: "Sahyadri College of Engineering · 8.96 CGPA · 2026",
      icon: GraduationCap,
    },
    {
      id: "experience",
      label: "Experience",
      value: "DevOps & AI Internships",
      detail: "Beulix Solutions · Edutainer · 2026",
      icon: Briefcase,
    },
    {
      id: "location",
      label: "Location",
      value: "Mangalore, Karnataka",
      detail: "India",
      icon: MapPin,
    },
    {
      id: "focus",
      label: "Current Focus",
      value: "Cloud-native & AI engineering",
      detail: "FastAPI · AWS · Kubernetes · LLMs",
      icon: Sparkles,
    },
  ] satisfies AboutInfoCard[],
};
