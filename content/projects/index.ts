import type { ProjectCaseStudy, ProjectListItem } from "@/types/project";

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "arthomax",
    title: "ArthoMax EMR (Electronic Medical Records Management System)",
    heroTitleLines: ["ArthoMax EMR", "Healthcare Platform"],
    summary: "Full-stack EMR for clinics with role-based web and Android access.",
    description:
      "Electronic medical records platform with secure workflows for doctors and receptionists.",
    category: "Full-Stack · Healthcare",
    tags: ["React", "FastAPI", "PostgreSQL", "JWT Authentication", "Capacitor", "Android Studio"],
    year: "2026",
    duration: "July 2026",
    cardMedia: { type: "illustration", illustration: "arthomax-hero" },
    gradient: "from-teal-600/25 via-cyan-600/15 to-slate-900/10",
    imageAccent:
      "bg-[radial-gradient(ellipse_at_35%_25%,rgba(45,212,191,0.35),transparent_58%)]",
    featured: true,
    showGallery: true,
    showGitHub: true,
    showArchitecture: true,
    showChallenges: false,
    showLearnings: false,
    // detailRepoUrl: "https://github.com/nayakanusha9/EMR_App.git",
    galleryImages: [
      {
        src: "/images/projects/arthomax/Login.png",
        alt: "ArthoMax EMR — Login",
        caption: "Login Page",
      },
      {
        src: "/images/projects/arthomax/Dashboard.png",
        alt: "ArthoMax EMR — Dashboard",
        caption: "Dashboard",
      },
      {
        src: "/images/projects/arthomax/Appointment Form.png",
        alt: "ArthoMax EMR — Appointment Form",
        caption: "Appointment Form",
      },
      {
        src: "/images/projects/arthomax/Patient Details.png",
        alt: "ArthoMax EMR — Patients",
        caption: "Patient Details",
      },
      {
        src: "/images/projects/arthomax/Clinical Search.png",
        alt: "ArthoMax EMR — Clinical Search",
        caption: "Clinical Search",
      },
    ],
    overview:
      "ArthoMax EMR unifies patient records, appointments, and clinic workflows in one secure platform. Built with FastAPI, PostgreSQL, and React, it delivers role-aware access across web and Android.",
    challengesSolutions: [],
    learnings: [],
    architecture: {
      type: "flow",
      nodes: [
        {
          id: "ui",
          label: "Android App / React UI",
          subtitle: "Doctor & receptionist dashboards",
        },
        {
          id: "api",
          label: "Backend API",
          subtitle: "FastAPI · REST endpoints",
        },
        {
          id: "db",
          label: "Database Layer",
          subtitle: "PostgreSQL · Supabase",
        },
        {
          id: "auth",
          label: "Authentication",
          subtitle: "JWT · role-based access control",
        },
        {
          id: "cloud",
          label: "Cloud Services",
          subtitle: "Render · Vercel · Supabase",
        },
      ],
    },
    orbitalTech: [
      { name: "React", iconKey: "siReact" },
      { name: "FastAPI", iconKey: "siFastapi" },
      { name: "Python", iconKey: "siPython" },
      { name: "PostgreSQL", iconKey: "siPostgresql" },
      { name: "Android", iconKey: "siAndroid" },
      { name: "Figma", iconKey: "siFigma" },
    ],
  },
  {
    slug: "cloud-native-deployment",
    title: "Hospital Management System – Cloud-Native CI/CD Deployment",
    heroTitleLines: ["Hospital Management", "CI/CD Pipeline"],
    summary: "GitOps CI/CD pipeline for hospital microservices on AWS EKS.",
    description:
      "Automated build, containerization, and Kubernetes deployment with observability.",
    category: "Cloud · DevOps",
    tags: ["AWS", "Docker", "Kubernetes", "Jenkins", "Argo CD", "SonarQube"],
    year: "2026",
    duration: "May 2026",
    cardMedia: { type: "illustration", illustration: "azure-deployment" },
    gradient: "from-cyan-500/25 via-blue-600/15 to-indigo-950/10",
    imageAccent:
      "bg-[radial-gradient(ellipse_at_60%_35%,rgba(0,120,212,0.35),transparent_55%)]",
    featured: true,
    showGallery: false,
    showGitHub: true,
    detailRepoUrl: "https://github.com/nayakanusha9/Hospital-Clone.git",
    overview:
      "End-to-end CI/CD pipeline for a hospital management system deployed on AWS EKS. Automates build, test, containerization, and GitOps release with Jenkins, Docker, Helm, and Argo CD.",
    challengesSolutions: [],
    learnings: [],
    architectureSummary:
      "Microservices run on Amazon EKS with Helm-managed releases, GitOps-driven deployments, and observability through Prometheus and Grafana.",
    architecture: {
      type: "diagram",
      diagram: "azure-deployment",
    },
    orbitalTech: [
      { name: "AWS", iconKey: "siAmazonwebservices" },
      { name: "Docker", iconKey: "siDocker" },
      { name: "Kubernetes", iconKey: "siKubernetes" },
      { name: "Helm", iconKey: "siHelm" },
      { name: "Jenkins", iconKey: "siJenkins" },
      { name: "GitHub Actions", iconKey: "siGithubactions" },
      { name: "Argo CD", iconKey: "siArgo" },
      { name: "SonarQube", iconKey: "siSonarqube" },
    ],
  },
  {
    slug: "ai-traffic-management",
    title: "An AI Approach for Real-Time Path Prediction for Traffic Congestion",
    heroTitleLines: ["AI Traffic", "Management System"],
    summary: "Real-time lane-wise vehicle detection and congestion analysis.",
    description:
      "Computer vision system with YOLO detection and a Flask monitoring dashboard.",
    category: "AI · Computer Vision",
    tags: ["Python", "Flask", "HTML", "CSS", "JavaScript", "YOLO", "Computer Vision"],
    year: "2025",
    duration: "November 2025",
    cardMedia: {
      type: "image",
      src: "/images/projects/ai-traffic/hero-result.png",
      alt: "AI traffic detection overlay showing lane-wise vehicle analysis",
    },
    gradient: "from-violet-500/20 via-indigo-500/15 to-slate-900/10",
    imageAccent:
      "bg-[radial-gradient(ellipse_at_50%_40%,rgba(139,92,246,0.35),transparent_55%)]",
    featured: true,
    showGallery: true,
    showGitHub: false,
    showArchitecture: false,
    showChallenges: false,
    showLearnings: false,
    galleryImages: [
      {
        src: "/images/projects/ai-traffic/landing-page.png",
        alt: "AI Traffic Management — Live Traffic Dashboard",
        caption: "Live Traffic Dashboard",
      },
      {
        src: "/images/projects/ai-traffic/hero-result.png",
        alt: "AI Traffic Management — Result Obtained",
        caption: "Result Obtained",
      },
      {
        src: "/images/projects/ai-traffic/dashboard.png",
        alt: "AI Traffic Management — Dashboard",
        caption: "Dashboard",
      },
    ],
    overview:
      "Real-time traffic monitoring system that processes video feeds for lane-wise vehicle detection and congestion analysis. Combines YOLO-based computer vision with a Flask dashboard for actionable insights.",
    challengesSolutions: [],
    learnings: [],
    architecture: {
      type: "diagram",
      diagram: "ai-pipeline",
    },
    orbitalTech: [
      { name: "Python", iconKey: "siPython" },
      { name: "Flask", iconKey: "siFlask" },
      { name: "YOLO", iconKey: "siYolo" },
      { name: "OpenCV", iconKey: "siOpencv" },
      { name: "JavaScript", iconKey: "siJavascript" },
      { name: "HTML/CSS", iconKey: "siHtml5" },
    ],
  },
];

export const projects: ProjectListItem[] = projectCaseStudies;

export const projectCaseStudyMap: Record<string, ProjectCaseStudy> =
  Object.fromEntries(projectCaseStudies.map((project) => [project.slug, project]));
