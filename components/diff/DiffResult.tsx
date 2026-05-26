"use client";

import { useMemo } from "react";
import type { DiffLine } from "@/types/diff";

type DiffResultProps = {
  lines: DiffLine[];
};

type PanelLine = {
  lineNumber: number;
  value: string;
  type: "unchanged" | "removed" | "added";
};

function toPanelLines(lines: DiffLine[], side: "left" | "right"): PanelLine[] {
  const panelLines: PanelLine[] = [];

  for (const line of lines) {
    if (side === "left") {
      if (line.type === "added") continue;
      panelLines.push({
        lineNumber: line.leftLineNumber ?? panelLines.length + 1,
        value: line.value,
        type: line.type === "removed" ? "removed" : "unchanged",
      });
      continue;
    }

    if (line.type === "removed") continue;
    panelLines.push({
      lineNumber: line.rightLineNumber ?? panelLines.length + 1,
      value: line.value,
      type: line.type === "added" ? "added" : "unchanged",
    });
  }

  return panelLines;
}

function pluralize(word: string, count: number): string {
  return count === 1 ? word : `${word}s`;
}

function panelText(lines: PanelLine[]): string {
  return lines.map((line) => `${line.lineNumber} ${line.value}`).join("\n");
}

export function DiffResult({ lines }: DiffResultProps) {
  const leftLines = useMemo(() => toPanelLines(lines, "left"), [lines]);
  const rightLines = useMemo(() => toPanelLines(lines, "right"), [lines]);

  const removalCount = useMemo(() => lines.filter((line) => line.type === "removed").length, [lines]);
  const additionCount = useMemo(() => lines.filter((line) => line.type === "added").length, [lines]);

  if (lines.length === 0) {
    return <div className="result-empty">No comparison result yet.</div>;
  }

  return (
    <div className="gitdiff-wrap">
      <section className="gitdiff-panel">
        <header className="gitdiff-meta">
          <div className="gitdiff-change removed">
            <span className="dot">⊖</span>
            <span>
              {removalCount} {pluralize("removal", removalCount)}
            </span>
          </div>
          <div className="gitdiff-info">
            <span>
              {leftLines.length} {pluralize("line", leftLines.length)}
            </span>
            <button
              type="button"
              className="ghost-btn"
              onClick={async () => navigator.clipboard.writeText(panelText(leftLines))}
            >
              Copy
            </button>
          </div>
        </header>

        <div className="gitdiff-code">
          {leftLines.map((line) => (
            <div key={`left-${line.lineNumber}-${line.value}`} className={`gitdiff-row ${line.type}`}>
              <span className="ln">{line.lineNumber}</span>
              <code>{line.value || " "}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="gitdiff-panel">
        <header className="gitdiff-meta">
          <div className="gitdiff-change added">
            <span className="dot">⊕</span>
            <span>
              {additionCount} {pluralize("addition", additionCount)}
            </span>
          </div>
          <div className="gitdiff-info">
            <span>
              {rightLines.length} {pluralize("line", rightLines.length)}
            </span>
            <button
              type="button"
              className="ghost-btn"
              onClick={async () => navigator.clipboard.writeText(panelText(rightLines))}
            >
              Copy
            </button>
          </div>
        </header>

        <div className="gitdiff-code">
          {rightLines.map((line) => (
            <div key={`right-${line.lineNumber}-${line.value}`} className={`gitdiff-row ${line.type}`}>
              <span className="ln">{line.lineNumber}</span>
              <code>{line.value || " "}</code>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
