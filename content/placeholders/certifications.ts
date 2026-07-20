export type CertificationItem = {
  id: string;
  title: string;
  provider: string;
  completedAt: string;
  iconKey: string;
  credentialId?: string;
  credentialUrl?: string;
  certificateFile?: string;
};

export const certificationsPlaceholder: CertificationItem[] = [
  {
    id: "microsoft-ai-azure",
    title: "Applied AI & Azure Learning",
    provider: "Microsoft",
    completedAt: "September 2025",
    iconKey: "siMicrosoftazure",
    certificateFile: "/images/certificates/Microsoft Applied AI Certificate.pdf",
  },
  {
    id: "accenture-ux",
    title: "Digital Skills: User Experience (UX)",
    provider: "Accenture",
    completedAt: "September 2025",
    iconKey: "siAccenture",
    certificateFile: "/images/certificates/Accenture UI-UX Certificate.pdf",
  },
  {
    id: "tce-devops",
    title: "DevOps Course (Docker, Kubernetes)",
    provider: "TCE",
    completedAt: "April 2025",
    iconKey: "siDocker",
  },
  {
    id: "infosys-software-engineering",
    title: "Software Engineering",
    provider: "Infosys Springboard",
    completedAt: "March 2025",
    iconKey: "siCoursera",
  },
  {
    id: "infosys-database-sql",
    title: "Database and SQL",
    provider: "Infosys Springboard",
    completedAt: "December 2024",
    iconKey: "siPostgresql",
    certificateFile: "/images/certificates/Database and SQL_certificate.pdf",
  },
];
