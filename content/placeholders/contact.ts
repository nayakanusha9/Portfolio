import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  type LucideIcon,
} from "lucide-react";

export type ContactCardItem = {
  id: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  icon: LucideIcon;
};

export const contactPlaceholder = {
  label: "Contact",
  title: "Let's Connect.",
  description:
    "I'm actively seeking full-time opportunities in Software Engineering, Cloud, AI, and DevOps. Whether you have an opportunity, a project, or simply want to connect, I'd be happy to hear from you.",
  email: "anu.nayak097@gmail.com",
  cards: [
    {
      id: "email",
      label: "Email",
      value: "anu.nayak097@gmail.com",
      href: "mailto:anu.nayak097@gmail.com",
      icon: Mail,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/anushanayak09",
      href: "https://www.linkedin.com/in/anushanayak09",
      external: true,
      icon: Linkedin,
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/nayakanusha9",
      href: "https://github.com/nayakanusha9",
      external: true,
      icon: Github,
    },
    {
      id: "location",
      label: "Location",
      value: "Mangalore, Karnataka, India",
      icon: MapPin,
    },
  ] satisfies (ContactCardItem & { valueDetail?: string })[],
};
