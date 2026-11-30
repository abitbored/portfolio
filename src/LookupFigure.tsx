import { useState } from "react";
import { ArrowRight, Database, Laptop, Server, X } from "lucide-react";
import { Link } from "./PageLink";
import { productLookup } from "./productLookup";
export function LookupFigure() {
  const [id, setId] = useState("1");
  const lookup = productLookup(id);
  const hitsDatabase = lookup.steps.some((s) => s.node === "db");
  return (
    <figure className="lookup-figure" aria-labelledby="lookup-question">
      <figcaption>
        <small>Personal project / Go + Gin</small>
        <h2 id="lookup-question">Where does an invalid request stop?</h2>
      </figcaption>
      <div className="lookup-input">
        <span>Product ID</span>
        <div role="group" aria-label="Try a product ID">
          {["1", "abc"].map((value) => (
            <button
              key={value}
              aria-pressed={value === id}
              onClick={() => setId(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
      <div className="lookup-paper" data-queries={hitsDatabase}>
        <div className="lookup-command">
          <code>{lookup.request}</code>
          <strong>{lookup.status}</strong>
        </div>
        <div className="lookup-path" key={id} aria-hidden="true">
          <div>
            <Laptop />
            <span>Client</span>
          </div>
          <i />
          <div>
            <Server />
            <span>Gin handler</span>
          </div>
          <i className="last-wire" />
          <div className="last-node">
            {hitsDatabase ? <Database /> : <X />}
            <span>{hitsDatabase ? "PostgreSQL" : "Skipped"}</span>
          </div>
        </div>
        <p role="status">
          <span className="sr-only">{lookup.status}. </span>
          {lookup.explanation}
        </p>
      </div>
      <Link
        className="notebook-link"
        to="/projects/online-store-backend#handler"
      >
        Read the handler and trace the request <ArrowRight size={16} />
      </Link>
    </figure>
  );
}
