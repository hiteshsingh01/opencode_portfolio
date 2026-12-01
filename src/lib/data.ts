export const profile = {
  name: "Hitesh Singh",
  role: "DevOps Engineer",
  motto: "Automate the path from commit to production.",
  location: "Jaipur, India",
  email: "hiteshsingh2k4@gmail.com",
  github: "https://github.com/hiteshsingh01",
  linkedin: "https://www.linkedin.com/in/hiteshsingh01",
  summary:
    "DevOps Engineer focused on CI/CD, containers, Kubernetes, infrastructure automation, and monitoring. I build reliable delivery pipelines and cloud-ready systems that help teams ship safely and consistently.",
  certifications: [
    {
      title: "Red Hat Certified System Administrator (RHCSA)",
      org: "Red Hat",
      period: "Certified",
    },
    {
      title: "B.Tech, Computer Science & Engineering",
      org: "Arya College of Engineering and IT",
      period: "2021 — 2025",
    },
  ],
};

export const whatIDo = [
  {
    title: "CI/CD",
    description:
      "Azure DevOps pipelines, branch policies, PR validation, approval gates, SonarQube quality gates.",
  },
  {
    title: "Containers",
    description:
      "Dockerfiles and container images for Node.js apps, managed containerized deployments.",
  },
  {
    title: "Kubernetes",
    description:
      "Pods, Deployments, Services, and troubleshooting deployments, networking and pod health.",
  },
  {
    title: "Data & Networking",
    description:
      "On-prem MongoDB master–slave HA cluster, subnetting, routing, TCP/IP, OSI, packet-flow analysis.",
  },
];

export const techStackGroups = [
  {
    title: "Cloud & Infrastructure",
    items: ["AWS", "Azure", "GCP", "Terraform", "Ansible", "Linux"],
  },
  {
    title: "Containers & Orchestration",
    items: ["Docker", "Kubernetes", "Helm", "Nginx"],
  },
  {
    title: "CI/CD & Automation",
    items: [
      "Azure DevOps",
      "GitHub Actions",
      "Jenkins",
      "SonarQube",
      "Git",
      "Bash",
    ],
  },
  {
    title: "Observability & Data",
    items: [
      "Prometheus",
      "Grafana",
      "CloudWatch",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "RabbitMQ",
      "Kafka",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
};

export const featuredProject: Project = {
  title: "Azure DevOps CI/CD — Java Finance Application",
  description:
    "Multi-stage Azure DevOps YAML pipeline for Java and Node.js applications. Automated build to deploy flow with approval gates and artifact versioning. Secure configuration via Azure Key Vault and Azure SQL, with controlled promotion across multiple environments.",
  tags: [
    "Azure DevOps",
    "YAML",
    "Java",
    "Node.js",
    "SonarQube",
    "Azure Key Vault",
    "Azure SQL",
  ],
};

export const projects: Project[] = [
  {
    title: "3D Portfolio",
    description:
      "Interactive 3D developer portfolio built with JavaScript and deployed on Netlify.",
    tags: ["JavaScript", "3D Web", "Portfolio"],
    github: "https://github.com/hiteshsingh01/3d_portfolio",
    live: "https://hiteshsingh01.netlify.app",
  },
  {
    title: "Node Todo CI/CD",
    description:
      "Node.js todo application used to practice CI/CD workflows and automated delivery concepts.",
    tags: ["Node.js", "EJS", "CI/CD"],
    github: "https://github.com/hiteshsingh01/node-todo-cicd",
  },
  {
    title: "DevOps Project 01",
    description:
      "DevOps-focused project exploring containerized application setup and deployment fundamentals through Docker-based workflows.",
    tags: ["Docker", "DevOps", "Containers"],
    github: "https://github.com/hiteshsingh01/devops_project_01",
  },
  {
    title: "Kubernetes Starter",
    description:
      "Repository to get started with Kubernetes for containerized application workflows.",
    tags: ["Kubernetes"],
    github: "https://github.com/hiteshsingh01/kubestarter",
  },
  {
    title: "AWS Dashboard",
    description:
      "Python-based dashboard for AWS-related information and operational visibility.",
    tags: ["Python", "AWS", "Cloud"],
    github: "https://github.com/hiteshsingh01/AWS_Dashboad",
  },
  {
    title: "MERN Docker Project",
    description:
      "MERN application workflow explored through Docker-based containerization and deployment.",
    tags: ["JavaScript", "Docker", "MERN"],
    github: "https://github.com/hiteshsingh01/mern-docker-project",
  },
];
