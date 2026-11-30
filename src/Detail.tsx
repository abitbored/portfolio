import { useParams } from "react-router";
import { Link } from "./PageLink";
import { ArrowLeft } from "lucide-react";
import { getProject } from "./projects";
import { Diagram } from "./Diagram";
import { StoreWalkthrough } from "./StoreWalkthrough";
export function Tags({ values }: { values: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {values.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function Missing() {
  return (
    <article className="reading">
      <small>404</small>
      <h1>Page not found</h1>
      <p>This address doesn’t point to a portfolio page.</p>
      <Link to="/">Return home</Link>
    </article>
  );
}
export function Detail() {
  const project = getProject(useParams().slug);
  if (!project) return <Missing />;
  return (
    <article className="reading">
      <Link className="back" to="/#projects">
        <ArrowLeft size={16} /> Selected work
      </Link>
      <small>
        {project.category}{" "}
        {project.category === "Professional" ? "contribution" : "project"}
      </small>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>
      <Tags values={project.tech} />
      <h2>Context</h2>
      <p>{project.context}</p>
      <h2>My contributions</h2>
      <ul>
        {project.contributions.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      {project.slug === "online-store-backend" ? (
        <StoreWalkthrough project={project} />
      ) : (
        <>
          <h2>Technical overview</h2>
          <Diagram key={project.slug} project={project} />
        </>
      )}
      {project.repositoryUrl && (
        <p>
          <a href={project.repositoryUrl}>Project repository</a>
        </p>
      )}
      {project.demoUrl && (
        <p>
          <a href={project.demoUrl}>Open project demo</a>
        </p>
      )}
      <Link className="back" to="/#projects">
        <ArrowLeft size={16} /> Back to selected work
      </Link>
    </article>
  );
}
