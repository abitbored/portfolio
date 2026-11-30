import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "./PageLink";
import { career, expertise, profile } from "./profile";
import { getProject } from "./projects";
import "./notebook.css";

const contributions = [
  [
    "edtech-platform-engineering",
    "Developed backend features for an education platform and contributed to its Angular frontend.",
    "EdTech application development",
  ],
  [
    "database-maintenance-automation",
    "Automated database sanitization for maintenance work using Jenkins.",
    "Database sanitization with Jenkins",
  ],
  [
    "development-workflow-automation",
    "Developed and maintained GitHub Actions workflows for the development team.",
    "Development workflows with GitHub Actions",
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
          <p className="location">Open to relocation</p>
        </div>
        <div className="intro-letter">
          <p className="standfirst">
            I’m Abi, a software engineer based in Yogyakarta.
          </p>
          <p>
            At Zettabyte, I built backend features for education software,
            worked on its Angular frontend, and automated database maintenance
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
            <h3>{job.org}</h3>
            <p className="employer">{job.role}</p>
            <p className="meta">{job.place}</p>
          </div>
          <ul className="contributions">
            {contributions.map(([slug, copy, label]) => (
              <li key={slug}>
                <Link className="notebook-link" to={"/projects/" + slug}>
                  {label} <ArrowUpRight size={15} />
                </Link>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="journal-section">
        <h2>Projects &amp; writing</h2>
        <div className="journal-index">
          <article className="index-note">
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
              For my Bangkit capstone, I built and deployed the backend for a
              pet ownership app on Google Cloud Platform.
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
            <a
              className="notebook-link"
              href={getProject("online-store-backend")?.repositoryUrl}
            >
              Read the Go source <ArrowUpRight size={15} />
            </a>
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
          <p>I’m open to software engineering roles.</p>
        </div>
        <a className="notebook-link" href={"mailto:" + profile.email}>
          {profile.email} <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  );
}
