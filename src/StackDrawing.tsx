import type { LucideIcon } from "lucide-react";
export function StackDrawing({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <svg
      className="stack-art"
      viewBox="0 0 360 290"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".8" fill="currentColor" opacity=".42" />
        </pattern>
        <pattern
          id="mesh"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
          patternTransform="matrix(1 .48 -1 .48 0 0)"
        >
          <path d="M16 0H0V16" stroke="currentColor" opacity=".28" />
        </pattern>
      </defs>
      <rect width="360" height="290" fill="url(#dots)" />
      <g stroke="currentColor" strokeLinejoin="round">
        <path
          d="M61 94v112m120-53v110m120-167v111"
          strokeDasharray="3 6"
          opacity=".7"
        />
        {[164, 117, 70].map((y, i) => (
          <g
            className="stack-layer"
            key={y}
            transform={"translate(0 " + y + ")"}
          >
            <path d="m61 24 120-57 120 57-120 58z" fill="var(--art-fill)" />
            <path
              d="m61 24 120 58 120-58v7L181 89 61 31z"
              fill="var(--art-fill)"
            />
            <path d="m61 24 120-57 120 57-120 58z" fill="url(#mesh)" />
            {i === 2 && (
              <g transform="translate(181 -2) matrix(1 .48 -1 .48 0 0)">
                <Icon width="54" height="54" strokeWidth="1.6" />
              </g>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}
