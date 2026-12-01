import { useParams } from "react-router";
import { Link } from "./PageLink";
import { ArrowLeft } from "lucide-react";
import { getProject, projects } from "./projects";
import { Diagram } from "./Diagram";
import { StoreWalkthrough } from "./StoreWalkthrough";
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
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  return (
    <article className="reading">
      <Link className="back" to="/#projects">
        <ArrowLeft size={16} /> Selected work
      </Link>
      <div className="study-opening">
        <small>{project.context}</small>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        <p className="study-stack">
          <strong>Stack</strong> {project.tech.join(" · ")}
        </p>
      </div>
      {project.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
          {section.source && (
            <a href={section.source.url}>{section.source.label}</a>
          )}
        </section>
      ))}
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
      <div
        role="navigation"
        className="study-navigation"
        aria-label="Case studies"
      >
        {previous && (
          <Link to={"/projects/" + previous.slug}>
            <small>Previous study</small>
            {previous.title}
          </Link>
        )}
        {next && (
          <Link to={"/projects/" + next.slug}>
            <small>Next study</small>
            {next.title}
          </Link>
        )}
      </div>
    </article>
  );
}
