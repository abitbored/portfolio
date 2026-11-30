import { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router";
import { Link } from "./PageLink";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Home } from "./Home";
import { Detail, Missing } from "./Detail";
import { getProject } from "./projects";
import { profile } from "./profile";
import { ShippingNote, shippingNote } from "./ShippingNote";
export function metadata(path: string) {
  if (path.replace(/\/$/, "") === shippingNote.path) {
    return {
      title: shippingNote.title + " | " + profile.name,
      description: shippingNote.description,
    };
  }
  const project = getProject(
    path.replace(/^\/projects\//, "").replace(/\/$/, ""),
  );
  return path === "/"
    ? {
        title: profile.name + " | " + profile.role,
        description: profile.description,
      }
    : project && path.startsWith("/projects/")
      ? {
          title: project.title + " | " + profile.name,
          description: project.summary,
        }
      : {
          title: "Page not found | " + profile.name,
          description: "Return to the portfolio of " + profile.name + ".",
        };
}
function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
  }, []);
  useEffect(() => setOpen(false), [location]);
  function toggle() {
    const next =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    setLight(next === "light");
    try {
      localStorage.setItem("abi-portfolio-theme", next);
    } catch {
      /* Storage can be disabled. */
    }
  }
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="bar">
        <Link className="brand" to="/" aria-label="Abi home">
          <img src="/favicon.svg" alt="" width="32" height="36" />
          Abi
        </Link>

        <button
          ref={trigger}
          className="icon menu"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {["Work", "Experience", "Contact"].map((label) => (
            <Link
              onClick={() => setOpen(false)}
              key={label}
              to={"/#" + (label === "Work" ? "projects" : label.toLowerCase())}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          className="icon theme"
          onClick={toggle}
          aria-label="Light theme"
          aria-pressed={light}
        >
          {light ? <Moon /> : <Sun />}
        </button>
      </div>
    </header>
  );
}
export function App() {
  const location = useLocation();
  const prior = useRef("");
  useEffect(() => {
    const page = metadata(location.pathname);
    document.title = page.title;
    for (const [selector, content] of [
      ['meta[name="description"]', page.description],
      ['meta[property="og:title"]', page.title],
      ['meta[property="og:description"]', page.description],
      ['meta[name="twitter:title"]', page.title],
      ['meta[name="twitter:description"]', page.description],
    ])
      document.querySelector(selector)?.setAttribute("content", content);
    const target =
      location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else if (prior.current && prior.current !== location.pathname) {
      window.scrollTo(0, 0);
      document.getElementById("main")?.focus();
    }
    prior.current = location.pathname;
  }, [location]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path={shippingNote.path} element={<ShippingNote />} />
          <Route path="/projects/:slug" element={<Detail />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <footer>
        <div className="bar">
          <Link className="brand" to="/" aria-label="Abi home">
            <img src="/favicon.svg" alt="" width="32" height="36" />
            Abi
          </Link>
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href={profile.github}>GitHub</a>
          <Link to={shippingNote.path}>{shippingNote.title}</Link>
          <a href={profile.linkedin}>LinkedIn</a>
        </div>
      </footer>
    </>
  );
}
