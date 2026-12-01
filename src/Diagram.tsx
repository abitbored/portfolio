import { useState } from "react";
import type { Project } from "./projects";
export function Diagram({
  project,
  guidedNode,
  onExplore,
}: {
  project: Project;
  guidedNode?: string;
  onExplore?: () => void;
}) {
  const [manualId, setManualId] = useState(project.nodes[0][0]);
  const id = guidedNode ?? manualId;
  const selected = project.nodes.find((n) => n[0] === id) ?? project.nodes[0];
  const label = (key: string) => project.nodes.find((n) => n[0] === key)?.[1];
  return (
    <figure className="diagram">
      <figcaption>
        Select a component to explore its role. Conceptual architecture —
        simplified illustration, not a production topology.
      </figcaption>
      <div className="diagram-body">
        <div className="diagram-nodes">
          <svg
            className="diagram-wires"
            viewBox={`0 0 48 ${project.nodes.length * 72}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {project.edges.map(([from, to], index) => {
              const y1 =
                project.nodes.findIndex((n) => n[0] === from) * 72 + 32;
              const y2 = project.nodes.findIndex((n) => n[0] === to) * 72 + 32;
              const x = 7 + index * 8;
              const route = `M47 ${y1}H${x}V${y2}H46m-5 -4 5 4-5 4`;
              return (
                <g key={from + to}>
                  <path d={route} className="wire-base" />
                  {(from === id || to === id) && (
                    <path
                      key={id}
                      d={route}
                      pathLength="1"
                      className="wire-active"
                    />
                  )}
                </g>
              );
            })}
          </svg>
          {project.nodes.map(([key, name, kind]) => (
            <button
              key={key}
              aria-pressed={key === selected[0]}
              onClick={() => {
                setManualId(key);
                onExplore?.();
              }}
            >
              <small>{kind}</small>
              {name}
            </button>
          ))}
        </div>
        <aside aria-live="polite">
          <small>Selected component</small>
          <div key={id} className="component-description">
            <h3>{selected[1]}</h3>
            <p>{selected[3]}</p>
          </div>
        </aside>
      </div>
      <p className="legend">
        Legend · Boxes represent components. Arrows describe relationships.
      </p>
      <ul>
        {project.edges.map(([a, b, reln]) => (
          <li key={a + b}>
            {label(a)} → {label(b)} <span>· {reln}</span>
          </li>
        ))}
      </ul>
      <details>
        <summary>Read diagram as text</summary>
        {project.nodes.map(([key, name, , description]) => (
          <p key={key}>
            <strong>{name}</strong> · {description}
          </p>
        ))}
      </details>
    </figure>
  );
}
