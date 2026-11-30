import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Layers,
  Workflow,
  MapPin,
  Download,
  Terminal,
  Mail,
} from "lucide-react";
import { Link } from "./PageLink";
import { useEffect, useRef, type ReactNode } from "react";
import { career, expertise, profile } from "./profile";
import { projects } from "./projects";
import { Tags } from "./Detail";
import { WorkExplorer } from "./WorkExplorer";
function Section({
  id,
  no,
  title,
  children,
}: {
  id: string;
  no: string;
  title: string;
  children: ReactNode;
}) {
  const heading = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = heading.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("entered");
        observer.disconnect();
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section id={id} tabIndex={-1} className="section">
      <div className="section-heading" ref={heading}>
        <span>{no} /</span>
        <h2>{title}</h2>
        <i />
      </div>
      {children}
    </section>
  );
}
function Social() {
  return (
    <div className="social">
      <a href={profile.github}>
        GitHub <ArrowUpRight />
      </a>
      <a href={profile.linkedin}>
        LinkedIn <ArrowUpRight />
      </a>
    </div>
  );
}
export function Home() {
  return (
    <div className="wrap">
      <section className="terminal">
        <div className="titlebar">
          <div className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>abi@portfolio: ~</span>
          <Terminal size={14} aria-hidden="true" />
        </div>
        <div className="hero">
          <div>
            <div className="prompt">&gt; whoami</div>
            <h1>{profile.name}</h1>
            <p className="role">
              Software Engineer<span aria-hidden="true">_</span>
            </p>
            <p className="intro">
              I build reliable software, from backend services and web
              applications to automated development workflows.
            </p>
            <p className="location">
              <MapPin size={14} />
              {profile.location} · Open to relocation
            </p>
            <div className="actions">
              <Link className="cta" to="/#projects">
                Explore my work <ArrowDownRight size={17} />
              </Link>
              {__HAS_RESUME__ && (
                <a href="/resume/abimanyu-wahyu-palagan.pdf" download>
                  <Download size={16} /> Download résumé
                </a>
              )}
            </div>
            <Social />
          </div>
          <WorkExplorer />
        </div>
      </section>
      <Section id="about" no="01" title="About me">
        <div className="about-copy">
          <p>
            I'm a Software Engineer based in Yogyakarta, Indonesia, with
            professional experience developing and maintaining education
            technology applications. My primary focus is backend development,
            including APIs, business logic, and databases.
          </p>
          <p>
            I've also contributed to Angular frontend development and automated
            development and database maintenance workflows with Jenkins and
            GitHub Actions. I enjoy understanding how applications are built,
            maintained, and delivered.
          </p>
        </div>
      </Section>
      <Section id="expertise" no="02" title="Engineering expertise">
        <div className="cards">
          {expertise.map((e, i) => {
            const Icon = [Braces, Layers, Workflow][i];
            return (
              <article key={e.title} className="card">
                <Icon className="accent" />
                <h3>{e.title}</h3>
                <p>{e.copy}</p>
                <Tags values={e.tech} />
              </article>
            );
          })}
        </div>
      </Section>
      <Section id="experience" no="03" title="Experience">
        <ol className="timeline">
          {career.map((c) => (
            <li key={c.org}>
              <small>{c.date}</small>
              <h3>{c.role}</h3>
              <strong>{c.org}</strong>
              <p className="meta">{c.place}</p>
              <ul>
                {c.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Tags values={c.tech} />
            </li>
          ))}
        </ol>
      </Section>
      <Section id="projects" no="04" title="Selected work">
        {["Professional contributions", "Personal & academic projects"].map(
          (group, i) => (
            <div className="group" key={group}>
              <h3>{group}</h3>
              {projects
                .filter((p) => (p.category === "Professional") === (i === 0))
                .map((p) => (
                  <article className="project-row" key={p.slug}>
                    <div>
                      <small>{p.category}</small>
                      <h4>{p.title}</h4>
                      <p>{p.summary}</p>
                      <Tags values={p.tech} />
                    </div>
                    <Link
                      className="back"
                      to={"/projects/" + p.slug}
                      aria-label={"View case study: " + p.title}
                    >
                      View case study <ArrowUpRight size={16} />
                    </Link>
                  </article>
                ))}
            </div>
          ),
        )}
      </Section>
      <Section id="education" no="05" title="Education">
        <small>2020–2024</small>
        <h3>Universitas Islam Negeri Sunan Kalijaga</h3>
        <p>Bachelor of Informatics · Software Engineering</p>
        <p className="meta">GPA 3.69 / 4.00</p>
      </Section>
      <Section id="contact" no="06" title="Let’s build something.">
        <p>
          I'm happy to connect about software engineering opportunities,
          technical projects, and professional collaboration.
        </p>
        <a className="email" href={"mailto:" + profile.email}>
          <Mail size={19} />
          {profile.email}
        </a>
        <p className="meta">{profile.location}</p>
        <Social />
      </Section>
    </div>
  );
}
