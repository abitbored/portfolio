import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "./PageLink";
import { career, expertise, profile } from "./profile";
import { getProject } from "./projects";
import { WorkExplorer } from "./WorkExplorer";
import "./notebook.css";

const contributions = [
  [
    "edtech-platform-engineering",
    "Developed backend features for an education platform and contributed to its Angular frontend.",
    "Explore the EdTech contribution",
  ],
  [
    "database-maintenance-automation",
    "Automated database sanitization for maintenance work using Jenkins.",
    "See the Jenkins sanitization flow",
  ],
  [
    "development-workflow-automation",
    "Developed and maintained GitHub Actions workflows for the development team.",
    "Explore development workflows",
  ],
] as const;

export function Home() {
  const [job, cohort] = career;
  return (
    <div className="wrap notebook">
      <section id="about" tabIndex={-1} className="notebook-intro">
        <div className="byline">
          <p className="occupation">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="location">
            <MapPin size={14} />
            {profile.location} · Open to relocation
          </p>
        </div>
        <div className="intro-letter">
          <p className="standfirst">
            I’m Abi. I build the software behind web applications and the tools
            that help teams maintain them.
          </p>
          <p>
            At Zettabyte, that meant developing features for education software,
            working on the Angular frontend, and automating database maintenance
            with Jenkins.
          </p>
          <div className="intro-actions">
            <Link to="/#projects">
              Explore my work <ArrowDown size={16} />
            </Link>
            {__HAS_RESUME__ && (
              <a href="/resume/abimanyu-wahyu-palagan.pdf" download>
                Download résumé
              </a>
            )}
            <a href={"mailto:" + profile.email}>
              Email me <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
      <section id="projects" tabIndex={-1} className="journal-section">
        <h2>Professional work</h2>
        <div className="work-spread">
          <div id="experience" tabIndex={-1}>
            <small>{job.date}</small>
            <h3>{job.role}</h3>
            <p className="employer">{job.org}</p>
            <p className="meta">{job.place}</p>
            <ul className="contributions">
              {contributions.map(([slug, copy, label]) => (
                <li key={slug}>
                  <p>{copy}</p>
                  <Link className="notebook-link" to={"/projects/" + slug}>
                    {label} <ArrowUpRight size={15} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <WorkExplorer />
        </div>
      </section>
      <section className="journal-section">
        <h2>Projects &amp; writing</h2>
        <div className="journal-index">
          <article>
            <small>Engineering note</small>
            <h3>
              <Link to="/how-this-site-ships">
                Fixing a focus outline without breaking keyboard navigation{" "}
                <ArrowUpRight />
              </Link>
            </h3>
            <p>
              A visual bug, a browser regression test, and the commit that
              shipped the fix.
            </p>
          </article>
          <article>
            <small>Academic project / Bangkit</small>
            <h3>
              <Link to="/projects/huze">
                Building the backend for Huze <ArrowUpRight />
              </Link>
            </h3>
            <p>
              {getProject("huze")?.summary} I developed and deployed the backend
              on Google Cloud Platform.
            </p>
          </article>
          <article>
            <small>Personal project / Go</small>
            <h3>
              <Link to="/projects/online-store-backend">
                Inside the Online Store Backend <ArrowUpRight />
              </Link>
            </h3>
            <p>
              Product browsing, shopping carts, checkout, and JWT authentication
              in a Go and PostgreSQL API.
            </p>
          </article>
        </div>
      </section>
      <section className="journal-section">
        <h2>Background</h2>
        <div className="background-grid">
          <div id="education" tabIndex={-1}>
            <small>2020–2024</small>
            <h3>Universitas Islam Negeri Sunan Kalijaga</h3>
            <p>Bachelor of Informatics · Software Engineering</p>
            <p className="meta">GPA 3.69 / 4.00</p>
          </div>
          <div>
            <small>{cohort.date}</small>
            <h3>{cohort.org}</h3>
            <p>{cohort.role}</p>
            <p>{cohort.items[0]}</p>
          </div>
        </div>
        <div id="expertise" tabIndex={-1}>
          <details>
            <summary>Engineering expertise and technologies</summary>
            <div className="skills-list">
              {expertise.map((e) => (
                <p key={e.title}>
                  <strong>{e.title}</strong> {e.tech.join(" · ")}
                </p>
              ))}
            </div>
          </details>
        </div>
      </section>
      <section
        id="contact"
        tabIndex={-1}
        className="journal-section contact-line"
      >
        <div>
          <h2>Get in touch</h2>
          <p>For software engineering opportunities and collaboration.</p>
        </div>
        <a className="notebook-link" href={"mailto:" + profile.email}>
          {profile.email} <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  );
}
