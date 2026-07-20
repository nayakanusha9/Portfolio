export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  technologies?: string[];
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
};

export type TechCategory = {
  id: string;
  label: string;
  items: string[];
};

export type AboutContent = {
  headline: string;
  bio: string[];
  highlights: string[];
};

export type ResumeContent = {
  summary: string;
  downloadUrl?: string;
};

export type ContactContent = {
  headline: string;
  description: string;
  email: string;
};
