import { useState } from "react";
import { productLookup } from "./productLookup";
import { Diagram } from "./Diagram";
import type { Project } from "./projects";

const source =
  "https://github.com/abitbored/online-store/blob/0d2b8dba28b5d8a7bac5ccd37787da38d9fb8054";
export function StoreWalkthrough({ project }: { project: Project }) {
  const [productId, setProductId] = useState("1");
  const [index, setIndex] = useState<number | null>(null);
  const { steps, status, response, request } = productLookup(productId);

  const step = index === null ? undefined : steps[index];

  return (
    <>
      <h2 id="handler" tabIndex={-1}>
        Design decision
      </h2>
      <h3>Parse the product ID before the lookup</h3>
      <p>
        A URL supplies text, while the product lookup takes an integer. The
        handler calls <code>strconv.Atoi</code> on the path parameter and
        returns a client error if conversion fails. For a numeric ID, it passes
        the parsed value to a parameterized GORM query.
      </p>
      <p>
        This adds a branch to the handler and gives malformed input a
        predictable response without a database round trip. Parsing only
        establishes that the value is an integer. Whether a product exists still
        requires a lookup.
      </p>
      <p className="source-links">
        <a href={source + "/routes/routes.go"}>Route definition</a> ·{" "}
        <a href={source + "/controllers/product_controller.go"}>
          Product handler
        </a>
      </p>
      <h2>Try a product lookup</h2>
      <section className="store-example" aria-label="Local API example">
        <p>
          Choose a product ID to replay a response in your browser. Both
          examples were captured by running the Go handler locally with a
          simulated database containing one sample notebook.
        </p>
        <label htmlFor="sample-id">Product ID</label>
        <select
          id="sample-id"
          value={productId}
          onChange={(e) => {
            setProductId(e.target.value);
            setIndex(null);
          }}
        >
          <option value="1">1 · Sample notebook</option>
          <option value="abc">abc · Malformed ID</option>
        </select>
        <div className="request-line">
          <code>{request}</code>
        </div>
        <p role="status">
          Response · <strong>{status}</strong>
        </p>
        <pre tabIndex={0} aria-label="JSON response">
          <code>{JSON.stringify(response, null, 2)}</code>
        </pre>
      </section>
      <h2>Follow the request</h2>
      <div className="request-guide">
        <div className="guide-controls">
          <button onClick={() => setIndex(index === null ? 0 : null)}>
            {index === null ? "Follow this request" : "End walkthrough"}
          </button>
          {index !== null && (
            <>
              <button
                disabled={index === 0}
                onClick={() => setIndex(index - 1)}
              >
                Previous
              </button>
              <button
                disabled={index === steps.length - 1}
                onClick={() => setIndex(index + 1)}
              >
                Next
              </button>
            </>
          )}
        </div>
        <div aria-live="polite" aria-atomic="true">
          {step && index !== null && (
            <p>
              <strong>
                Step {index + 1} of {steps.length}
              </strong>{" "}
              · {step.action}
            </p>
          )}
        </div>
        <details>
          <summary>Read the request sequence</summary>
          <ol>
            {steps.map((s) => (
              <li key={s.action}>{s.action}</li>
            ))}
          </ol>
        </details>
      </div>
      <Diagram
        project={project}
        guidedNode={step?.node}
        onExplore={() => setIndex(null)}
      />
    </>
  );
}
