import type { ReactNode } from "react";
import type { ServiceId } from "@/src/lib/content";

/** Ink outlines, with the part that does the thinking in gold. */
const DRAWINGS: Record<ServiceId, { ink: ReactNode; gold: ReactNode }> = {
  "ai-applications": {
    ink: <path d="M5 9h38v30H5zM5 17h38M10 13h.01M15 13h.01" />,
    gold: <path d="M24 22v12M18 28h12" />,
  },
  "llm-rag": {
    ink: <path d="M7 6h22v36H7zM13 14h10M13 21h10M13 28h5" />,
    gold: <path d="M32 35a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM38 33l6 7" />,
  },
  "agents-automation": {
    ink: <path d="M4 19h10v10H4zM34 5h10v10H34zM34 33h10v10H34zM29 21l6-6M29 27l6 6M14 24h5" />,
    gold: <path d="M24 29a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />,
  },
  "document-intelligence": {
    ink: <path d="M9 5h21l9 9v29H9zM30 5v9h9M15 35h18M15 15h8" />,
    gold: <path d="M15 21h18v8H15z" />,
  },
  "custom-software": {
    ink: <path d="M5 5h16v16H5zM27 27h16v16H27zM5 27h16v16H5z" />,
    gold: <path d="M27 5h16v16H27z" />,
  },
  "cloud-infrastructure": {
    ink: <path d="M6 5h36v10H6zM6 33h36v10H6zM12 10h.01M12 38h.01M24 15v4M24 29v4" />,
    gold: <path d="M6 19h36v10H6zM12 24h.01" />,
  },
};

export function CapabilityIcon({ id }: { id: ServiceId }) {
  const { ink, gold } = DRAWINGS[id];
  return (
    <svg width="52" height="52" viewBox="0 0 48 48" fill="none" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true">
      <g stroke="currentColor">{ink}</g>
      <g stroke="var(--gold)" strokeWidth="2.5">
        {gold}
      </g>
    </svg>
  );
}
