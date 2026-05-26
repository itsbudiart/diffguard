import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

type DiffEditorProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function DiffEditor({ label, value, onChange, placeholder }: DiffEditorProps) {
  const [scrollTop, setScrollTop] = useState(0);
  const [gutterLines, setGutterLines] = useState<string[]>(["1"]);
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const mirrorRef = useRef<HTMLDivElement | null>(null);

  const rawLines = useMemo(() => value.split("\n"), [value]);
  const lineCount = useMemo(() => Math.max(1, rawLines.length), [rawLines.length]);
  const gutterDigits = useMemo(() => Math.max(2, String(lineCount).length), [lineCount]);

  useEffect(() => {
    const textarea = textAreaRef.current;
    if (!textarea) return;

    if (!mirrorRef.current) {
      const mirror = document.createElement("div");
      mirror.style.position = "absolute";
      mirror.style.top = "-99999px";
      mirror.style.left = "0";
      mirror.style.visibility = "hidden";
      mirror.style.pointerEvents = "none";
      mirror.style.whiteSpace = "pre-wrap";
      mirror.style.wordBreak = "break-word";
      mirror.style.overflowWrap = "anywhere";
      mirror.style.padding = "0";
      mirror.style.border = "0";
      mirror.style.boxSizing = "content-box";
      document.body.appendChild(mirror);
      mirrorRef.current = mirror;
    }

    const mirror = mirrorRef.current;

    const recalculate = () => {
      const styles = window.getComputedStyle(textarea);
      const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
      const paddingRight = Number.parseFloat(styles.paddingRight) || 0;
      const usableWidth = Math.max(0, textarea.clientWidth - paddingLeft - paddingRight);

      let lineHeight = Number.parseFloat(styles.lineHeight);
      if (!Number.isFinite(lineHeight)) {
        const fontSize = Number.parseFloat(styles.fontSize) || 13;
        lineHeight = fontSize * 1.3;
      }

      mirror.style.width = `${usableWidth}px`;
      mirror.style.fontFamily = styles.fontFamily;
      mirror.style.fontSize = styles.fontSize;
      mirror.style.fontWeight = styles.fontWeight;
      mirror.style.fontStyle = styles.fontStyle;
      mirror.style.letterSpacing = styles.letterSpacing;
      mirror.style.lineHeight = styles.lineHeight;
      mirror.style.tabSize = styles.tabSize;

      const nextGutterLines: string[] = [];

      rawLines.forEach((line, index) => {
        mirror.textContent = line.length > 0 ? line : " ";

        const wraps = Math.max(1, Math.round(mirror.scrollHeight / lineHeight));
        nextGutterLines.push(String(index + 1));

        for (let i = 1; i < wraps; i += 1) {
          nextGutterLines.push("");
        }
      });

      if (nextGutterLines.length === 0) {
        nextGutterLines.push("1");
      }

      setGutterLines(nextGutterLines);
    };

    recalculate();

    const resizeObserver = new ResizeObserver(recalculate);
    resizeObserver.observe(textarea);

    return () => {
      resizeObserver.disconnect();
    };
  }, [rawLines]);

  useEffect(() => {
    return () => {
      const mirror = mirrorRef.current;
      if (mirror && mirror.parentNode) {
        mirror.parentNode.removeChild(mirror);
      }
      mirrorRef.current = null;
    };
  }, []);

  return (
    <div className="editor-card bare">
      {label ? <label className="editor-label">{label}</label> : null}
      <div className="editor-shell" style={{ "--gutter-digits": gutterDigits } as CSSProperties}>
        <div className="editor-gutter" aria-hidden="true">
          <div className="editor-gutter-lines" style={{ transform: `translateY(-${scrollTop}px)` }}>
            {gutterLines.map((lineNumber, index) => (
              <span className="editor-gutter-line" key={`${lineNumber || "_"}-${index}`}>
                {lineNumber}
              </span>
            ))}
          </div>
        </div>
        <textarea
          ref={textAreaRef}
          className="editor"
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
          wrap="soft"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
