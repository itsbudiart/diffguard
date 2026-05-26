import type { DiffMode, DiffOptions } from "@/types/diff";

type DiffToolbarProps = {
  mode: DiffMode;
  options: DiffOptions;
  onOptionChange: (next: DiffOptions) => void;
  onCompare: () => void;
  onFormat: () => void;
  onValidate: () => void;
  onSwap: () => void;
  onClear: () => void;
};

export function DiffToolbar({
  mode,
  options,
  onOptionChange,
  onCompare,
  onFormat,
  onValidate,
  onSwap,
  onClear,
}: DiffToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <button type="button" className="primary-btn" onClick={onCompare}>
          Compare
        </button>
        {(mode === "json" || mode === "yaml" || mode === "xml") && (
          <button type="button" onClick={onFormat}>
            Format
          </button>
        )}
        {(mode === "json" || mode === "yaml" || mode === "xml") && (
          <button type="button" onClick={onValidate}>
            Validate
          </button>
        )}
        <button type="button" onClick={onSwap}>
          Swap
        </button>
        <button type="button" onClick={onClear}>
          Clear
        </button>
      </div>

      <div className="toolbar-right">
        <label>
          <input
            type="checkbox"
            checked={options.ignoreWhitespace}
            onChange={(e) => onOptionChange({ ...options, ignoreWhitespace: e.target.checked })}
          />
          Ignore whitespace
        </label>
        <label>
          <input
            type="checkbox"
            checked={options.ignoreCase}
            onChange={(e) => onOptionChange({ ...options, ignoreCase: e.target.checked })}
          />
          Ignore case
        </label>
        <label>
          <input
            type="checkbox"
            checked={options.ignoreEmptyLines}
            onChange={(e) => onOptionChange({ ...options, ignoreEmptyLines: e.target.checked })}
          />
          Ignore empty lines
        </label>
      </div>
    </div>
  );
}
