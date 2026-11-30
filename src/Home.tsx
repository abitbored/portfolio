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

const journalPages = {
  Work: [
    [
      "Education software",
      "Backend development & Angular",
      "/projects/edtech-platform-engineering",
    ],
    [
      "Database maintenance",
      "Jenkins automation",
      "/projects/database-maintenance-automation",
    ],
    [
      "Development workflows",
      "GitHub Actions",
      "/projects/development-workflow-automation",
    ],
  ],
  Projects: [
    ["Huze", "Cloud computing capstone", "/projects/huze"],
    ["Online store", "Go & PostgreSQL", "/projects/online-store-backend"],
  ],
  Writing: [
    [
      "How this site ships",
      "A keyboard focus bug, from report to regression test",
      "/how-this-site-ships",
    ],
  ],
} as const;

function JournalIndex() {
  const [page, setPage] = useState<keyof typeof journalPages>("Work");
  return (
    <aside className="contents-leaf" aria-labelledby="contents-title">
      <h2 id="contents-title">In this journal</h2>
      <div
        className="contents-tabs"
        role="group"
        aria-label="Journal categories"
      >
        {(Object.keys(journalPages) as (keyof typeof journalPages)[]).map(
          (category) => (
            <button
              key={category}
              type="button"
              aria-pressed={category === page}
              onClick={() => setPage(category)}
            >
              {category}
            </button>
          ),
        )}
      </div>
      <ul className="contents-list" aria-label={page}>
        {journalPages[page].map(([title, detail, to]) => (
          <li key={to}>
            <Link to={to}>
              <span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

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
          <p className="occupation">{profile.role} · Yogyakarta</p>
          <h1>{profile.name}</h1>
          <p className="intro-copy">
            I’m Abi. I build backends for education software and automate
            database maintenance. My love of medieval fantasy games found its
            way into these pages.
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
        <div className="cover-portrait">
          <img
            src="/portraits/abi-1280.webp"
            srcSet="/portraits/abi-640.webp 640w, /portraits/abi-1280.webp 1280w"
            sizes="(max-width: 880px) 94vw, 660px"
            width="1280"
            height="720"
            alt="An oil-style portrait of Abi in purple and gold armor, holding his helmet beside a sunlit window."
            fetchPriority="high"
          />
        </div>
        <JournalIndex />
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
        <ol className="career-record">
          <li>
            <p className="record-date">2025–2026</p>
            <div>
              <h3>{job.role}</h3>
              <Link className="notebook-link" to="/#employer">
                Work at {job.org} <ArrowUpRight size={15} />
              </Link>
            </div>
          </li>
          <li id="education" tabIndex={-1}>
            <p className="record-date">2020–2024</p>
            <div>
              <h3>Bachelor of Informatics</h3>
              <p>Universitas Islam Negeri Sunan Kalijaga</p>
              <p className="meta">Software Engineering · GPA 3.69 / 4.00</p>
              <div className="capstone-note">
                <small>{cohort.date}</small>
                <h4>{cohort.org}</h4>
                <p>{cohort.role}</p>
                <Link className="notebook-link" to="/projects/huze">
                  Read the Huze capstone <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </li>
        </ol>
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
