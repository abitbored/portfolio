export type DiagramNode = [
  id: string,
  label: string,
  kind: string,
  description: string,
];
export type Connection = [source: string, target: string, relationship: string];
export interface Project {
  slug: string;
  title: string;
  category: "Professional" | "Personal" | "Academic";
  summary: string;
  context: string;
  contributions: string[];
  repositoryUrl?: string;
  demoUrl?: string;
  tech: string[];
  nodes: DiagramNode[];
  edges: Connection[];
}
export const projects: Project[] = [
  {
    slug: "edtech-platform-engineering",
    title: "EdTech application engineering",
    category: "Professional",
    summary:
      "Backend features and Angular frontend contributions for an education technology application.",
    context:
      "At Zettabyte, I contributed to one of two major education technology applications delivered for a client between May 2025 and August 2026.",
    contributions: [
      "Developed and maintained backend features supporting application functionality and business requirements.",
      "Contributed to Angular frontend development.",
    ],
    tech: ["JavaScript", "Express.js", "GraphQL", "MongoDB", "Angular"],
    nodes: [
      [
        "ui",
        "Frontend",
        "Client",
        "The interface presents application features to users.",
      ],
      [
        "api",
        "Application layer",
        "Service",
        "APIs and business logic support application functionality.",
      ],
      [
        "db",
        "Database",
        "Database",
        "The database stores application records.",
      ],
    ],
    edges: [
      ["ui", "api", "Requests application functionality"],
      ["api", "db", "Reads and writes application data"],
    ],
  },
  {
    slug: "database-maintenance-automation",
    title: "Database maintenance automation",
    category: "Professional",
    summary:
      "Database sanitization automated with Jenkins to support maintenance workflows.",
    context:
      "My work at Zettabyte included automating a database maintenance process.",
    contributions: ["Automated database sanitization using Jenkins."],
    tech: ["Jenkins", "Database automation"],
    nodes: [
      [
        "job",
        "Jenkins job",
        "Automation",
        "Jenkins coordinates the maintenance work.",
      ],
      [
        "process",
        "Sanitization",
        "Process",
        "The process prepares sanitized database output.",
      ],
      [
        "output",
        "Sanitized database",
        "Output",
        "The output represents the result of sanitization.",
      ],
    ],
    edges: [
      ["job", "process", "Runs sanitization"],
      ["process", "output", "Produces sanitized output"],
    ],
  },
  {
    slug: "development-workflow-automation",
    title: "Development workflow automation",
    category: "Professional",
    summary:
      "GitHub Actions workflows supporting day-to-day software development.",
    context: "At Zettabyte, I worked on automation for development processes.",
    contributions: ["Developed and maintained workflows using GitHub Actions."],
    tech: ["GitHub Actions", "GitHub", "Git"],
    nodes: [
      [
        "event",
        "Repository event",
        "Input",
        "An event illustrates how an automated workflow can begin.",
      ],
      [
        "flow",
        "Workflow",
        "Automation",
        "A workflow defines the automation to run.",
      ],
      [
        "tasks",
        "Automation tasks",
        "Process",
        "Tasks represent work carried out by the workflow.",
      ],
    ],
    edges: [
      ["event", "flow", "Can initiate a workflow"],
      ["flow", "tasks", "Coordinates tasks"],
    ],
  },
  {
    slug: "huze",
    title: "Huze",
    category: "Academic",
    summary:
      "A pet ownership application with APIs for application features and machine learning model execution.",
    context: "Huze was my Bangkit Academy cloud computing capstone project.",
    contributions: [
      "Developed the backend for Huze.",
      "Deployed the backend on Google Cloud Platform.",
    ],
    tech: ["Node.js", "Hapi.js", "PostgreSQL", "Flask", "GCP"],
    nodes: [
      [
        "app",
        "Huze backend",
        "Application",
        "The backend supports a pet ownership application.",
      ],
      [
        "main",
        "Application API",
        "Service",
        "Handles general application functions.",
      ],
      [
        "ml",
        "Model execution API",
        "Service",
        "Provides a separate API for running the machine learning model.",
      ],
      [
        "cloud",
        "Google Cloud Platform",
        "Cloud",
        "GCP was the deployment environment for the backend.",
      ],
    ],
    edges: [
      ["app", "main", "Includes general application functions"],
      ["app", "ml", "Includes model execution capability"],
      ["app", "cloud", "Deployed on GCP"],
    ],
  },
  {
    slug: "online-store-backend",
    repositoryUrl: "https://github.com/abitbored/online-store",
    title: "Online Store Backend",
    category: "Personal",
    summary:
      "A REST API for product browsing, shopping carts, checkout, and customer authentication.",
    context:
      "An online store backend built with Go and Gin, backed by PostgreSQL.",
    contributions: [
      "Built the store API for browsing products, managing a cart, and checking out.",
      "Implemented customer authentication using JWT.",
    ],
    tech: ["Go", "Gin", "PostgreSQL", "REST APIs", "JWT"],
    nodes: [
      [
        "client",
        "API client",
        "Client",
        "A client makes requests to the store API.",
      ],
      [
        "api",
        "Go / Gin API",
        "Service",
        "The REST API supports browsing, shopping carts, checkout, and customer authentication.",
      ],
      [
        "db",
        "PostgreSQL",
        "Database",
        "PostgreSQL provides persistent storage for the backend.",
      ],
      [
        "jwt",
        "JWT authentication",
        "Capability",
        "The API supports customer authentication using JWT.",
      ],
    ],
    edges: [
      ["client", "api", "Sends REST requests"],
      ["api", "db", "Works with stored data"],
      ["api", "jwt", "Supports authentication"],
    ],
  },
];
export function getProject(slug?: string) {
  return projects.find((project) => project.slug === slug);
}
