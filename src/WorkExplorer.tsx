import { useState } from "react";
import { ArrowUpRight, Code2, Database, Workflow } from "lucide-react";
import { Link } from "./PageLink";
import { getProject } from "./projects";
import { StackDrawing } from "./StackDrawing";

const examples = [
  { label: "EdTech", slug: "edtech-platform-engineering", icon: Code2 },
  {
    label: "Database",
    slug: "database-maintenance-automation",
    icon: Database,
  },
  {
    label: "Workflow",
    slug: "development-workflow-automation",
    icon: Workflow,
  },
];

export function WorkExplorer() {
  const [active, setActive] = useState(examples[0]);
  const project = getProject(active.slug);
  if (!project) return null;
  return (
    <section className="work-explorer" aria-label="Explore professional work">
      <div
        className="explorer-controls"
        role="group"
        aria-label="Choose a project"
      >
        {examples.map((example) => (
          <button
            key={example.slug}
            type="button"
            aria-pressed={example === active}
            onClick={() => setActive(example)}
          >
            {example.label}
          </button>
        ))}
      </div>
      <div className="explorer-content" aria-live="polite" aria-atomic="true">
        <div className="explorer-diagram" key={active.slug}>
          <StackDrawing icon={active.icon} />
          <div className="explorer-flow">
            <small>Conceptual flow</small>
            <ol>
              {project.nodes.map(([id, name]) => (
                <li key={id}>{name}</li>
              ))}
            </ol>
          </div>
        </div>
        <h3>
          <Link to={"/projects/" + project.slug}>
            {project.title}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </h3>
      </div>
    </section>
  );
}
