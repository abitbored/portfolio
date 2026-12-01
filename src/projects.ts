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
  deck: string;
  sections: {
    heading: string;
    body: string;
    source?: { label: string; url: string };
  }[];
  repositoryUrl?: string;
  demoUrl?: string;
  tech: string[];
  nodes: DiagramNode[];
  edges: Connection[];
}
export const projects: Project[] = [
  {
    slug: "edtech-platform-engineering",
    title: "EdTech Platform Engineering",
    category: "Professional",
    context: "Backend Developer · Zettabyte",
    deck: "Backend features, application business logic, and Angular contributions for a production education platform.",
    sections: [
      {
        heading: "My contribution",
        body: "My primary responsibility was developing and maintaining backend features. I worked with Node.js, GraphQL, and MongoDB on application logic and data access, and contributed to Angular features on the same application.",
      },
    ],
    summary:
      "At Zettabyte, I developed and maintained backend features for one of two education applications delivered to a client. I also worked on its Angular frontend.",
    tech: ["Node.js", "GraphQL", "MongoDB", "Angular", "Express.js"],
    nodes: [
      [
        "ui",
        "Angular frontend",
        "Interface",
        "Angular presents the features users interact with. My work included frontend contributions alongside my backend responsibilities.",
      ],
      [
        "api",
        "GraphQL API",
        "Application",
        "The Node.js backend exposes application operations through GraphQL and handles feature logic.",
      ],
      [
        "db",
        "MongoDB",
        "Storage",
        "Application records persist here. Backend code reads and updates the records that a feature needs.",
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
    context: "Backend Developer · Zettabyte",
    deck: "Automating database sanitization with Jenkins as part of recurring maintenance.",
    sections: [
      {
        heading: "Maintenance workflow",
        body: "I automated the sanitization process using Jenkins. The flow below follows the maintenance task from the job that runs it to the sanitized database output.",
      },
    ],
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
        "A database with the sanitization process applied is the output of this maintenance task.",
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
    context: "Backend Developer · Zettabyte",
    deck: "Building and maintaining GitHub Actions workflows for the development team.",
    sections: [
      {
        heading: "My contribution",
        body: "I developed and maintained workflows in GitHub Actions to streamline development processes. The diagram illustrates how a repository event, workflow definition, and tasks relate at a conceptual level.",
      },
    ],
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
    context: "Academic · Bangkit capstone",
    deck: "A pet ownership app with separate APIs for application features and machine learning.",
    sections: [
      {
        heading: "Two backend responsibilities",
        body: "The application API uses Node.js and Hapi.js, with PostgreSQL for application data. A separate Flask API handles model execution in Python. This split gives the application features and model calls distinct entry points.",
      },
      {
        heading: "My contribution",
        body: "As part of the Bangkit cloud computing cohort, I developed the backend and deployed it on Google Cloud Platform.",
      },
    ],
    summary:
      "For my Bangkit capstone, I developed and deployed the backend for Huze, a pet ownership app, on Google Cloud Platform. It has separate APIs for application features and machine learning model execution.",
    tech: ["Node.js", "Hapi.js", "PostgreSQL", "Flask", "GCP"],
    nodes: [
      [
        "app",
        "Huze backend",
        "Application",
        "Huze exposes application features and model execution through separate APIs.",
      ],
      [
        "main",
        "Application API",
        "Node.js · Hapi.js",
        "Handles general application functions.",
      ],
      [
        "ml",
        "Model execution API",
        "Python · Flask",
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
    context: "Personal · Go API",
    deck: "A store API covering authenticated carts, product lookup, and checkout in PostgreSQL.",
    sections: [
      {
        heading: "From cart to order",
        body: "Checkout loads the customer’s cart with its products and calculates totals from unit prices and quantities. It writes the price and quantity to each order item, so the recorded purchase retains the price used at checkout.",
      },
      {
        heading: "The persistence boundary",
        body: "The service creates the order, writes each item, updates stock, and finally clears the cart. These are separate database calls. An error partway through can leave earlier writes in place; making the whole checkout atomic would require a transaction around the sequence.",
        source: {
          label: "Read the checkout service",
          url: "https://github.com/abitbored/online-store/blob/0d2b8dba28b5d8a7bac5ccd37787da38d9fb8054/services/cart_service.go",
        },
      },
    ],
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
