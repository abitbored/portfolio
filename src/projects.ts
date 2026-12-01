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
    deck: "GraphQL and MongoDB work on academic assessments, student results, and certification workflows.",
    sections: [
      {
        heading: "Assessment and certification",
        body: "I worked on the backend logic behind academic configurations, assessments, and student results. My work included maintaining the GraphQL APIs that exposed this data and investigating inconsistencies in the underlying MongoDB records.",
      },
      {
        heading: "Working with the frontend team",
        body: "I worked with frontend developers to agree on what each feature needed from the API and contributed to the Angular application itself. That gave me a view of both sides of a feature, from the data a screen requested to the logic that supplied it.",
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
    slug: "cloud-backup-engineering",
    title: "Cloud backup engineering",
    category: "Professional",
    context: "Infrastructure · July–December 2026",
    deck: "Configuring cross-account S3 replication, tracing a failed copy to a policy mismatch, and contributing to disaster recovery procedures.",
    summary:
      "I configured and troubleshot Amazon S3 replication across AWS accounts and Regions. The work covered both new uploads and objects already in storage.",
    tech: ["Amazon S3", "AWS IAM", "S3 Batch Replication"],
    sections: [
      {
        heading: "Extending live replication",
        body: "Some source buckets already replicated to another destination. Before adding a destination, I checked which role the live rule used and which permissions it still needed. I adapted the shared guide to each bucket’s Region and lifecycle configuration and used S3 Batch Replication for existing objects.",
      },
      {
        heading: "Why the destination rejected every copy",
        body: "I compared a failing rule with a working one and traced the difference to the role named in the rule. The destination bucket policy allowed a different role. I applied a correction. Verification was still pending at the end of the investigation: a new object needed to show completed replication, and the batch report needed to show zero failures.",
      },
      {
        heading: "Making the backup procedures usable",
        body: "I flagged three assumptions in the replication guide: where the batch manifest could be stored, when Object Lock permissions were needed, and which encryption settings were in use. I contributed the findings to the implementation report and change record. The disaster recovery documentation also covered database backups, source repository backups, and file backups.",
      },
    ],
    nodes: [
      [
        "live",
        "Live replication",
        "New uploads",
        "The source bucket’s replication rule specifies a destination and the role S3 uses to copy eligible objects.",
      ],
      [
        "batch",
        "Batch replication",
        "Existing objects",
        "A batch job handles objects already in storage. Its completion report gives an object-level record of successes and failures.",
      ],
      [
        "destination",
        "Destination bucket",
        "Cross-account access",
        "The receiving bucket’s policy must allow the replication role named by the source rule.",
      ],
    ],
    edges: [
      ["live", "destination", "Copies eligible new objects"],
      ["batch", "destination", "Requests replication of existing objects"],
    ],
  },
  {
    slug: "jenkins-backup-pipelines",
    title: "Jenkins backup pipelines",
    category: "Professional",
    context: "Cloud Backup Engineer · Backup automation",
    deck: "Backing up S3 files to a second AWS Region and to Azure, with independent checks for missing or unreadable copies.",
    summary:
      "I built two Jenkins backup pipelines and separate daily jobs to check their results. Each destination needed a different way to tell a missing file from an expected difference.",
    tech: ["Jenkins", "Amazon S3", "Azure", "SFTP"],
    sections: [
      {
        heading: "Why matching file counts failed",
        body: "Every 15 minutes, Jenkins assumed an AWS role and synced objects to S3 in another Region. Deleting a source file deliberately left its backup in place. Once that happened, even a healthy backup could have a different file count. I replaced the count comparison with a check that each source object had a corresponding backup. Extra destination objects were expected.",
      },
      {
        heading: "Checking a moving source",
        body: "I moved validation into a read-only daily job. It gives recent files time to arrive and checks apparent gaps again before reporting them, since a copy can finish while the job is running. I aligned the schedules and validation dates to UTC and estimated the cost of listing objects when choosing the check frequency.",
      },
      {
        heading: "Verifying each SFTP upload",
        body: "The second pipeline copied files from S3 to Azure over SFTP each day. I found that an interactive session could exit successfully even after an individual upload failed, so I added a check for each upload. Some accented filenames also changed on arrival. The Azure validation job matched those files by their embedded UUID so a renamed copy could still be identified.",
      },
      {
        heading: "Reading files back",
        body: "Both validation jobs read back a random sample of files. On S3, fetching the object exposed an access error that the metadata check had obscured. I requested the required permission and it was granted. At the last Azure check, two files were still unaccounted for. That reconciliation remains open.",
      },
      {
        heading: "Maintaining the Jenkins jobs",
        body: "On the Windows runner, I fixed Unicode handling for object names, a line-ending issue in temporary credentials, and an SFTP batch-mode change that interfered with authentication. I then organized the sync and validation scripts for peer review while preserving their behavior and exit codes.",
      },
    ],
    nodes: [
      [
        "source",
        "Source objects",
        "Input",
        "The source listing identifies the files expected at each destination.",
      ],
      [
        "regional",
        "Regional S3 backup",
        "15-minute sync",
        "Copies objects across Regions and retains backup copies after source deletion.",
      ],
      [
        "azure",
        "Azure file backup",
        "Daily sync",
        "Transfers files over SFTP and checks each upload individually.",
      ],
      [
        "checks",
        "Read-only validation",
        "Daily checks",
        "Separate jobs reconcile each destination against the source and read back a random sample of files.",
      ],
    ],
    edges: [
      ["source", "regional", "Copies objects across Regions"],
      ["source", "azure", "Transfers files over SFTP"],
      ["regional", "checks", "Provides retained copies for verification"],
      ["azure", "checks", "Provides uploaded files for reconciliation"],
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
