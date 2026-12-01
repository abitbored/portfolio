import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "./PageLink";
import { career, expertise, profile } from "./profile";
import { projects, type Project } from "./projects";
import "./notebook.css";

function Profiles({ includeEmail = false }: { includeEmail?: boolean }) {
  return (
    <div className="profile-links">
      {includeEmail && <a href={"mailto:" + profile.email}>Email me</a>}
      <a href={profile.github}>
        GitHub <ArrowUpRight size={15} />
      </a>
      <a href={profile.linkedin}>
        LinkedIn <ArrowUpRight size={15} />
      </a>
    </div>
  );
}

function StudyEntry({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article className={featured ? "study-entry flagship" : "study-entry"}>
      <div>
        <small>{project.context}</small>
        <h3>
          <Link to={"/projects/" + project.slug}>
            {project.title} <ArrowUpRight aria-hidden="true" size={19} />
          </Link>
        </h3>
        <p>{project.deck}</p>
        <ul className="tech-line" aria-label="Technologies">
          {project.tech.slice(0, 4).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      {featured && (
        <div className="layer-list">
          <small>Application layers</small>
          <ol>
            {project.nodes.map(([id, name, kind]) => (
              <li key={id}>
                <span>{kind}</span>
                {name}
              </li>
            ))}
          </ol>
        </div>
      )}
    </article>
  );
}

export function Home() {
  const [job, cohort] = career;
  const [flagship, ...supporting] = projects.filter(
    (p) => p.category === "Professional",
  );
  return (
    <div className="wrap notebook">
      <section className="portfolio-intro" aria-labelledby="owner">
        <p className="rubric">{profile.role} · Indonesia</p>
        <h1 id="owner">{profile.name}</h1>
        <p className="hero-lead">
          Building reliable software, from application to infrastructure.
        </p>
        <p className="hero-summary">
          I’m Abi, a software engineer focused on backend development. At
          Zettabyte, I built features for a production education platform,
          contributed to its Angular frontend, and automated database
          maintenance.
        </p>
        <div className="hero-links">
          <div className="actions-row">
            <Link className="work-link" to="/#projects">
              Explore my work <ArrowDown size={16} />
            </Link>
            {__HAS_RESUME__ ? (
              <a href={profile.resumePath} download>
                Download résumé
              </a>
            ) : (
              <Link to="/#contact">Get in touch</Link>
            )}
          </div>
          <Profiles includeEmail />
        </div>
      </section>
      <section
        id="expertise"
        tabIndex={-1}
        aria-label="Core expertise"
        className="expertise-strip"
      >
        {expertise.map((e) => (
          <div key={e.title}>
            <h2>{e.title}</h2>
            <p>{e.copy}</p>
          </div>
        ))}
      </section>
      <section id="projects" tabIndex={-1} className="folio-section">
        <h2>Selected engineering work</h2>
        <StudyEntry project={flagship} featured />
        <div className="entry-pair">
          {supporting.map((p) => (
            <StudyEntry key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <section
        id="experience"
        tabIndex={-1}
        className="folio-section split-section"
      >
        <h2>Professional experience</h2>
        <div id="employer" tabIndex={-1}>
          <small>
            <span>{job.date}</span> · {job.place}
          </small>
          <h3>{job.org}</h3>
          <p className="role-line">{job.role}</p>
          <p>
            My main responsibility was backend development for a client’s
            education platform. Alongside feature work, I helped troubleshoot
            servers, supported application deployments, and contributed to
            application security work. I used English in daily collaboration
            with the team.
          </p>
        </div>
      </section>
      <section className="folio-section">
        <h2>Personal projects &amp; capstone</h2>
        <div className="entry-pair">
          {projects
            .filter((p) => p.category !== "Professional")
            .map((p) => (
              <StudyEntry key={p.slug} project={p} />
            ))}
        </div>
      </section>
      <section id="about" tabIndex={-1} className="folio-section split-section">
        <h2>About Abi</h2>
        <div>
          <p>
            I’m an Informatics graduate in Yogyakarta, Indonesia. I enjoy
            tracing problems across the API, database, and infrastructure. I’m
            particularly interested in cloud engineering and secure software
            delivery. Outside engineering, I love medieval fantasy games; that’s
            where this portfolio got its lettering and purple binding.
          </p>
          <div id="education" tabIndex={-1} className="education">
            <h3>Education</h3>
            <small>2020–2024</small>
            <h4>Universitas Islam Negeri Sunan Kalijaga</h4>
            <p>
              Bachelor of Informatics · Software Engineering
              <br />
              GPA 3.69 / 4.00
            </p>
            <small>{cohort.date}</small>
            <h4>{cohort.org}</h4>
            <p>
              {cohort.role} · <Link to="/projects/huze">Huze capstone</Link>
            </p>
          </div>
        </div>
      </section>
      <section
        id="contact"
        tabIndex={-1}
        className="folio-section split-section"
      >
        <h2>Let’s build something.</h2>
        <div>
          <p>
            Have a backend role or an engineering project in mind? I’d be happy
            to hear about it.
          </p>
          <a className="contact-address" href={"mailto:" + profile.email}>
            {profile.email} <ArrowRight size={18} />
          </a>
          <Profiles />
        </div>
      </section>
    </div>
  );
}
