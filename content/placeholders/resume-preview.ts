export type ResumeQuickFact = {
  id: string;
  label: "Education" | "Experience" | "Projects" | "Skills";
  value: string;
};

export const resumePreviewPlaceholder = {
  label: "Resume",
  title: "Resume",
  description:
    "My complete resume highlighting education, technical skills, internships, projects, and certifications—all in one place.",
  name: "Anusha Nayak",
  role: "Software Engineer",
  tagline: "Full-stack · Cloud-native · AI",
  fileName: "Anusha_Nayak_Resume.pdf",
  updatedAt: "Last updated · 2026",
  summary:
    "Computer Science engineer with hands-on experience in software development, DevOps, and cloud technologies — skilled in FastAPI, AWS, Docker, Kubernetes, and CI/CD automation.",
  quickFacts: [
    {
      id: "education",
      label: "Education",
      value: "B.E. Computer Science · Sahyadri College · 8.96 CGPA",
    },
    {
      id: "experience",
      label: "Experience",
      value: "DevOps Intern · Beulix Solutions · AI Intern · Edutainer",
    },
    {
      id: "projects",
      label: "Projects",
      value: "ArthoMax EMR, Hospital CI/CD, Traffic Prediction",
    },
    {
      id: "skills",
      label: "Skills",
      value: "Python, FastAPI, React, AWS, Docker, Kubernetes, PostgreSQL",
    },
  ] satisfies ResumeQuickFact[],
  resumeSrc: "/resume.pdf",
  downloadHref: "/resume.pdf",
};
