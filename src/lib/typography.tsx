import type { ReactNode } from "react";

const COMPOUND = /([^\s-]+(?:-[^\s-]+)+)/g;

/**
 * Keeps hyphenated compounds ("Post-Launch", "End-to-End", "Customer-Facing")
 * on one line so narrow card titles never break as "Post-" / "Launch".
 * Text is rendered verbatim; only line-breaking behaviour changes.
 */
export function keepCompounds(text: string): ReactNode {
  const parts = text.split(COMPOUND);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );
}
