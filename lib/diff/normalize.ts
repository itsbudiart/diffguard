import type { DiffOptions } from "@/types/diff";

export function normalizeText(input: string, options: DiffOptions): string {
  let output = input;

  if (options.ignoreCase) {
    output = output.toLowerCase();
  }

  if (options.ignoreWhitespace) {
    output = output
      .split("\n")
      .map((line) => line.trim())
      .join("\n");
  }

  if (options.ignoreEmptyLines) {
    output = output
      .split("\n")
      .filter((line) => line.trim() !== "")
      .join("\n");
  }

  return output;
}
