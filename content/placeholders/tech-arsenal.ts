export type TechCategory =
  | "Programming"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Cloud"
  | "DevOps"
  | "AI"
  | "Tools";

export type TechSkillItem = {
  id: string;
  name: string;
  iconKey: string;
  category: TechCategory;
  description: string;
  usedIn: {
    experience: string[];
    projects: string[];
  };
};

export type TechCategoryGroup = {
  id: string;
  label: TechCategory;
  items: TechSkillItem[];
};

export const TECH_SKILL_CATEGORY_ORDER: TechCategory[] = [
  "Programming",
  "Frontend",
  "Backend",
  "Database",
  "Cloud",
  "DevOps",
  "AI",
  "Tools",
];

export const techSkillGroups: TechCategoryGroup[] = [
  {
    id: "programming",
    label: "Programming",
    items: [
      {
        id: "python",
        name: "Python",
        iconKey: "siPython",
        category: "Programming",
        description: "Backend services, automation, and AI application logic.",
        usedIn: {
          experience: ["Edutainer"],
          projects: ["ArthoMax EMR", "AI Traffic Management"],
        },
      },
      {
        id: "javascript",
        name: "JavaScript",
        iconKey: "siJavascript",
        category: "Programming",
        description: "Interactive web interfaces and dashboard logic.",
        usedIn: {
          experience: [],
          projects: ["AI Traffic Management"],
        },
      },
      {
        id: "sql",
        name: "SQL",
        iconKey: "siSql",
        category: "Programming",
        description: "Structured querying for relational data models.",
        usedIn: {
          experience: [],
          projects: ["ArthoMax EMR"],
        },
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      {
        id: "react",
        name: "React",
        iconKey: "siReact",
        category: "Frontend",
        description: "Modern UI development for web applications.",
        usedIn: {
          experience: [],
          projects: ["ArthoMax EMR"],
        },
      },
      {
        id: "html5",
        name: "HTML5",
        iconKey: "siHtml5",
        category: "Frontend",
        description: "Semantic markup for web dashboards and interfaces.",
        usedIn: {
          experience: [],
          projects: ["AI Traffic Management"],
        },
      },
      {
        id: "css3",
        name: "CSS3",
        iconKey: "siCss",
        category: "Frontend",
        description: "Responsive styling and polished UI presentation.",
        usedIn: {
          experience: [],
          projects: ["AI Traffic Management"],
        },
      },
      {
        id: "figma",
        name: "Figma",
        iconKey: "siFigma",
        category: "Frontend",
        description: "UI/UX design and interface prototyping.",
        usedIn: {
          experience: [],
          projects: [],
        },
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      {
        id: "fastapi",
        name: "FastAPI",
        iconKey: "siFastapi",
        category: "Backend",
        description: "High-performance REST APIs with automatic documentation.",
        usedIn: {
          experience: [],
          projects: ["ArthoMax EMR"],
        },
      },
      {
        id: "flask",
        name: "Flask",
        iconKey: "siFlask",
        category: "Backend",
        description: "Lightweight Python web framework for APIs and dashboards.",
        usedIn: {
          experience: [],
          projects: ["AI Traffic Management"],
        },
      },
      {
        id: "rest-apis",
        name: "REST APIs",
        iconKey: "siRestapi",
        category: "Backend",
        description: "RESTful service design for secure client-server communication.",
        usedIn: {
          experience: [],
          projects: ["ArthoMax EMR"],
        },
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    items: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        iconKey: "siPostgresql",
        category: "Database",
        description: "Relational database for structured application data.",
        usedIn: {
          experience: [],
          projects: ["ArthoMax EMR"],
        },
      },
      {
        id: "mysql",
        name: "MySQL",
        iconKey: "siMysql",
        category: "Database",
        description: "Relational database for structured data storage.",
        usedIn: {
          experience: [],
          projects: [],
        },
      },
      {
        id: "mongodb",
        name: "MongoDB",
        iconKey: "siMongodb",
        category: "Database",
        description: "Document database for flexible data models.",
        usedIn: {
          experience: [],
          projects: [],
        },
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    items: [
      {
        id: "aws",
        name: "AWS",
        iconKey: "siAmazonwebservices",
        category: "Cloud",
        description: "Cloud infrastructure for scalable production workloads.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "ec2",
        name: "EC2",
        iconKey: "siAmazonec2",
        category: "Cloud",
        description: "Elastic compute for cloud-hosted application environments.",
        usedIn: {
          experience: [],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "iam",
        name: "IAM",
        iconKey: "siAmazoniam",
        category: "Cloud",
        description: "Identity and access management for secure cloud resources.",
        usedIn: {
          experience: [],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "eks",
        name: "EKS",
        iconKey: "siAmazoneks",
        category: "Cloud",
        description: "Managed Kubernetes on AWS for container orchestration.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "s3",
        name: "S3",
        iconKey: "siAmazons3",
        category: "Cloud",
        description: "Object storage for artifacts and cloud-native assets.",
        usedIn: {
          experience: [],
          projects: [],
        },
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    items: [
      {
        id: "docker",
        name: "Docker",
        iconKey: "siDocker",
        category: "DevOps",
        description: "Containerization for reproducible builds and deployments.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "kubernetes",
        name: "Kubernetes",
        iconKey: "siKubernetes",
        category: "DevOps",
        description: "Container orchestration for scaling and rolling updates.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "jenkins",
        name: "Jenkins",
        iconKey: "siJenkins",
        category: "DevOps",
        description: "CI automation for build, test, and deployment pipelines.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "helm",
        name: "Helm",
        iconKey: "siHelm",
        category: "DevOps",
        description: "Kubernetes package management for repeatable releases.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "argocd",
        name: "Argo CD",
        iconKey: "siArgo",
        category: "DevOps",
        description: "GitOps-driven continuous deployment on Kubernetes.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "github-actions",
        name: "GitHub Actions",
        iconKey: "siGithubactions",
        category: "DevOps",
        description: "Automated CI/CD workflows integrated with GitHub.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "maven",
        name: "Maven",
        iconKey: "siApachemaven",
        category: "DevOps",
        description: "Build automation and dependency management in CI pipelines.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "sonarqube",
        name: "SonarQube",
        iconKey: "siSonarqube",
        category: "DevOps",
        description: "Continuous code quality and security analysis.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
    ],
  },
  {
    id: "ai",
    label: "AI",
    items: [
      {
        id: "machine-learning",
        name: "Machine Learning",
        iconKey: "siTensorflow",
        category: "AI",
        description: "Applied ML for prediction and intelligent systems.",
        usedIn: {
          experience: ["Edutainer"],
          projects: ["AI Traffic Management"],
        },
      },
      {
        id: "computer-vision",
        name: "Computer Vision",
        iconKey: "siComputervision",
        category: "AI",
        description: "Visual analysis from live video and image data.",
        usedIn: {
          experience: [],
          projects: ["AI Traffic Management"],
        },
      },
      {
        id: "yolo",
        name: "YOLO",
        iconKey: "siYolo",
        category: "AI",
        description: "Real-time object detection for traffic monitoring.",
        usedIn: {
          experience: [],
          projects: ["AI Traffic Management"],
        },
      },
      {
        id: "llms",
        name: "LLMs & Generative AI",
        iconKey: "siOpenai",
        category: "AI",
        description: "Large language models and generative AI workflows.",
        usedIn: {
          experience: ["Edutainer"],
          projects: [],
        },
      },
      {
        id: "prompt-engineering",
        name: "Prompt Engineering",
        iconKey: "siPromptengineering",
        category: "AI",
        description: "Designing effective prompts for accurate LLM outputs.",
        usedIn: {
          experience: ["Edutainer"],
          projects: [],
        },
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      {
        id: "git",
        name: "Git",
        iconKey: "siGit",
        category: "Tools",
        description: "Version control for collaborative development.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd", "Edutainer"],
          projects: [],
        },
      },
      {
        id: "github",
        name: "GitHub",
        iconKey: "siGithub",
        category: "Tools",
        description: "Source control hosting and CI/CD integration.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["ArthoMax EMR", "Hospital Management CI/CD"],
        },
      },
      {
        id: "linux",
        name: "Linux",
        iconKey: "siLinux",
        category: "Tools",
        description: "Server and cloud environment administration.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd"],
          projects: ["Hospital Management CI/CD"],
        },
      },
      {
        id: "vscode",
        name: "VS Code",
        iconKey: "siVisualstudiocode",
        category: "Tools",
        description: "Primary editor for full-stack and DevOps workflows.",
        usedIn: {
          experience: ["Beulix Solutions Pvt Ltd", "Edutainer"],
          projects: [],
        },
      },
    ],
  },
];

/** @deprecated Use techSkillGroups */
export const techArsenalGroups = techSkillGroups;

/** @deprecated Use TechSkillItem */
export type TechArsenalItem = TechSkillItem;
