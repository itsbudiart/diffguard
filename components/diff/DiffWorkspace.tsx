"use client";

import { useMemo, useState } from "react";
import { DiffEditor } from "@/components/diff/DiffEditor";
import { DiffModeTabs } from "@/components/diff/DiffModeTabs";
import { DiffResult } from "@/components/diff/DiffResult";
import { DiffToolbar } from "@/components/diff/DiffToolbar";
import { generateTextDiff } from "@/lib/diff/text-diff";
import { formatJson, validateJson } from "@/lib/parser/json-parser";
import { formatXml, validateXml } from "@/lib/parser/xml-parser";
import { formatYaml, validateYaml } from "@/lib/parser/yaml-parser";
import type { DiffLine, DiffMode, DiffOptions, UploadedFileInfo } from "@/types/diff";

const DEFAULT_OPTIONS: DiffOptions = {
  ignoreWhitespace: false,
  ignoreCase: false,
  ignoreEmptyLines: false,
};

export function DiffWorkspace() {
  const [mode, setMode] = useState<DiffMode>("text");
  const [leftText, setLeftText] = useState("");
  const [rightText, setRightText] = useState("");
  const [options, setOptions] = useState<DiffOptions>(DEFAULT_OPTIONS);
  const [result, setResult] = useState<DiffLine[]>([]);
  const [status, setStatus] = useState<{ tone: "error" | "info" | "success"; message: string } | null>(
    null,
  );
  const [leftFile, setLeftFile] = useState<UploadedFileInfo | undefined>(undefined);
  const [rightFile, setRightFile] = useState<UploadedFileInfo | undefined>(undefined);

  const leftLineCount = useMemo(() => (leftText ? leftText.split("\n").length : 0), [leftText]);
  const rightLineCount = useMemo(() => (rightText ? rightText.split("\n").length : 0), [rightText]);

  const removalCount = useMemo(() => result.filter((line) => line.type === "removed").length, [result]);
  const additionCount = useMemo(() => result.filter((line) => line.type === "added").length, [result]);

  function normalizeByMode(value: string, currentMode: DiffMode): string {
    if (!value.trim()) return value;
    if (currentMode === "json") return formatJson(value);
    if (currentMode === "yaml") return formatYaml(value);
    if (currentMode === "xml") return formatXml(value);
    return value;
  }

  function validateByMode(value: string, currentMode: DiffMode) {
    if (!value.trim()) return { valid: true };
    if (currentMode === "json") return validateJson(value);
    if (currentMode === "yaml") return validateYaml(value);
    if (currentMode === "xml") return validateXml(value);
    return { valid: true };
  }

  function handleCompare() {
    setStatus(null);

    if (!leftText.trim() && !rightText.trim()) {
      setStatus({ tone: "error", message: "Both left and right inputs are empty." });
      setResult([]);
      return;
    }

    if (mode === "json" || mode === "yaml" || mode === "xml") {
      const leftValidation = validateByMode(leftText, mode);
      const rightValidation = validateByMode(rightText, mode);

      if (!leftValidation.valid || !rightValidation.valid) {
        setStatus({
          tone: "info",
          message: `${mode.toUpperCase()} is invalid on one side. Diff is still shown as plain text.`,
        });
      } else if (mode === "json") {
        const formattedLeft = normalizeByMode(leftText, mode);
        const formattedRight = normalizeByMode(rightText, mode);

        setLeftText(formattedLeft);
        setRightText(formattedRight);
        setResult(generateTextDiff(formattedLeft, formattedRight, options));
        return;
      }
    }

    setResult(generateTextDiff(leftText, rightText, options));
  }

  function handleValidate() {
    setStatus(null);

    if (!(mode === "json" || mode === "yaml" || mode === "xml")) return;

    const leftValidation = validateByMode(leftText, mode);
    const rightValidation = validateByMode(rightText, mode);

    if (!leftValidation.valid) {
      setStatus({ tone: "error", message: `Left side is invalid: ${leftValidation.message}` });
      return;
    }

    if (!rightValidation.valid) {
      setStatus({ tone: "error", message: `Right side is invalid: ${rightValidation.message}` });
      return;
    }

    setStatus({ tone: "success", message: `${mode.toUpperCase()} is valid on both sides.` });
  }

  function handleFormat() {
    setStatus(null);
    if (!(mode === "json" || mode === "yaml" || mode === "xml")) return;

    try {
      setLeftText(normalizeByMode(leftText, mode));
      setRightText(normalizeByMode(rightText, mode));
    } catch (formatError) {
      setStatus({
        tone: "error",
        message: formatError instanceof Error ? formatError.message : "Failed to format content.",
      });
    }
  }

  function handleSwap() {
    setStatus(null);
    setLeftText(rightText);
    setRightText(leftText);
    setLeftFile(rightFile);
    setRightFile(leftFile);
  }

  function handleClear() {
    setStatus(null);
    setLeftText("");
    setRightText("");
    setResult([]);
    setLeftFile(undefined);
    setRightFile(undefined);
  }

  function handleModeChange(nextMode: DiffMode) {
    setMode(nextMode);
    setStatus(null);
    setResult([]);
  }

  return (
    <section className="workspace-shell">
      <div className="workspace-main">
        <article className="compare-card">
          <DiffModeTabs mode={mode} onChange={handleModeChange} />

          <DiffToolbar
            mode={mode}
            options={options}
            onOptionChange={setOptions}
            onCompare={handleCompare}
            onFormat={handleFormat}
            onValidate={handleValidate}
            onSwap={handleSwap}
            onClear={handleClear}
          />

          {status ? <div className={`status ${status.tone}`}>{status.message}</div> : null}

          <div className="editor-grid">
            <div>
              <div className="editor-meta">
                <span>Original</span>
                <span>Lines 1-{leftLineCount || 1}</span>
              </div>
              <DiffEditor
                label=""
                value={leftText}
                onChange={setLeftText}
                placeholder="Paste original content here..."
              />
            </div>

            <div>
              <div className="editor-meta">
                <span>Modified</span>
                <span>Lines 1-{rightLineCount || 1}</span>
              </div>
              <DiffEditor
                label=""
                value={rightText}
                onChange={setRightText}
                placeholder="Paste modified content here..."
              />
            </div>
          </div>

          <DiffResult lines={result} />

          <div className="diff-summary">
            <span className="minus">{removalCount} removals</span>
            <span className="plus">{additionCount} additions</span>
            <span>{removalCount + additionCount} changes</span>
          </div>
        </article>

        

        
      </div>
    </section>
  );
}
