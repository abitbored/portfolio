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
      "At Zettabyte, I developed and maintained backend features for one of two education applications delivered to a client. I also worked on its Angular frontend.",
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
      "At Zettabyte, I used Jenkins to automate database sanitization as part of the team’s maintenance work.",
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
      "At Zettabyte, I developed and maintained GitHub Actions workflows for the development team.",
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
      "For my Bangkit capstone, I developed and deployed the backend for Huze, a pet ownership app, on Google Cloud Platform. It has separate APIs for application features and machine learning model execution.",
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
      "I built a Go API for browsing products, managing a cart, and checking out. It uses PostgreSQL for storage and JWT for customer authentication.",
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
