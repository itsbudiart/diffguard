import clsx from "clsx";
import type { DiffMode } from "@/types/diff";

const MODES: DiffMode[] = ["text", "json", "yaml", "xml"];
const MODE_LABELS: Record<DiffMode, string> = {
  text: "Text",
  json: "JSON",
  yaml: "YAML",
  xml: "XML"
};

type DiffModeTabsProps = {
  mode: DiffMode;
  onChange: (mode: DiffMode) => void;
};

export function DiffModeTabs({ mode, onChange }: DiffModeTabsProps) {
  return (
    <div className="tabs" role="tablist" aria-label="Diff modes">
      {MODES.map((item) => (
        <button
          key={item}
          type="button"
          role="tab"
          aria-selected={mode === item}
          className={clsx("tab", mode === item && "active")}
          onClick={() => onChange(item)}
        >
          {MODE_LABELS[item]}
        </button>
      ))}
    </div>
  );
}
