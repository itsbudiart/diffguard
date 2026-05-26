import { diffLines } from "diff";
import { normalizeText } from "@/lib/diff/normalize";
import type { DiffLine, DiffOptions } from "@/types/diff";

export function generateTextDiff(
  left: string,
  right: string,
  options: DiffOptions,
): DiffLine[] {
  const normalizedLeft = normalizeText(left, options);
  const normalizedRight = normalizeText(right, options);
  const changes = diffLines(normalizedLeft, normalizedRight);

  const result: DiffLine[] = [];
  let leftLineNumber = 1;
  let rightLineNumber = 1;

  for (const change of changes) {
    const lines = change.value.split("\n");
    if (lines[lines.length - 1] === "") {
      lines.pop();
    }

    for (const line of lines) {
      if (change.added) {
        result.push({
          type: "added",
          value: line,
          rightLineNumber,
        });
        rightLineNumber += 1;
        continue;
      }

      if (change.removed) {
        result.push({
          type: "removed",
          value: line,
          leftLineNumber,
        });
        leftLineNumber += 1;
        continue;
      }

      result.push({
        type: "unchanged",
        value: line,
        leftLineNumber,
        rightLineNumber,
      });
      leftLineNumber += 1;
      rightLineNumber += 1;
    }
  }

  return result;
}
