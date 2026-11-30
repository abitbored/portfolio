import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "./PageLink";
import { career, expertise, profile } from "./profile";
import { getProject } from "./projects";
import "./notebook.css";

const contributions = [
  ["edtech-platform-engineering", "EdTech application development"],
  ["database-maintenance-automation", "Database sanitization with Jenkins"],
  [
    "development-workflow-automation",
    "Development workflows with GitHub Actions",
  ],
] as const;

function FocusDemo() {
  const target = useRef<HTMLDivElement>(null);
  const [before, setBefore] = useState(false);
  function replay(old: boolean) {
    setBefore(old);
    target.current?.focus({ preventScroll: true });
  }
  return (
    <div className="focus-demo">
      <p>
        Try the return from a case study. Then press Tab to follow the focus.
      </p>
      <div
        className="demo-buttons"
        role="group"
        aria-label="Replay the focus change"
      >
        <button onClick={() => replay(true)}>Before the fix</button>
        <button onClick={() => replay(false)}>After the fix</button>
      </div>
      <div
        ref={target}
        role="group"
        tabIndex={-1}
        aria-label={
          before
            ? "Before the fix, the whole list is outlined"
            : "After the fix, the heading is marked"
        }
        className={before ? "focus-sample old-focus" : "focus-sample"}
      >
        <strong>Selected work</strong>
        <Link to="/projects/huze">
          Huze <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export function Home() {
  const [job, cohort] = career;
  return (
    <div className="wrap notebook">
      <section id="about" tabIndex={-1} className="notebook-intro">
        <div className="byline">
          <p className="occupation">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="intro-copy">
            I’m Abi, a backend engineer in Yogyakarta. I’ve built education
            software and automated database maintenance. I love medieval and
            fantasy games, so I made this site feel like a field journal.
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
        <div className="gatehouse" aria-hidden="true">
          <img
            src="/art/gatehouse-960.webp"
            srcSet="/art/gatehouse-540.webp 540w, /art/gatehouse-960.webp 960w"
            sizes="(max-width: 800px) 94vw, 660px"
            width="960"
            height="640"
            alt=""
            fetchPriority="high"
          />
          <i className="pennant" />
        </div>
      </section>
      <section id="projects" tabIndex={-1} className="journal-section">
        <h2>Professional work</h2>
        <div className="work-spread">
          <div id="employer" tabIndex={-1}>
            <small>{job.date}</small>
            <h3>{job.org}</h3>
            <p className="employer">{job.role}</p>
            <p className="meta">{job.place}</p>
          </div>
          <ul className="contributions">
            {contributions.map(([slug, label]) => (
              <li key={slug}>
                <Link className="notebook-link" to={"/projects/" + slug}>
                  {label} <ArrowUpRight size={15} />
                </Link>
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
            <FocusDemo />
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
      <section id="experience" tabIndex={-1} className="journal-section">
        <h2>Experience &amp; education</h2>
        <figure className="career-plot">
          <figcaption>Education &amp; work</figcaption>
          <div className="plot-years" aria-hidden="true">
            <span>2020</span>
            <span>2023</span>
            <span>2026</span>
          </div>
          <ul>
            <li>
              <Link to="/#education">
                <span>Informatics degree</span>
                <time>2020–24</time>
              </Link>
            </li>
            <li>
              <Link to="/projects/huze">
                <span>Bangkit capstone</span>
                <time>2023</time>
              </Link>
            </li>
            <li>
              <Link to="/#employer">
                <span>Backend developer</span>
                <time>2025–26</time>
              </Link>
            </li>
          </ul>
        </figure>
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
          <p>I’m open to software engineering roles and relocation.</p>
        </div>
        <a className="notebook-link" href={"mailto:" + profile.email}>
          {profile.email} <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  );
}
