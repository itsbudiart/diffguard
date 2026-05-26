import { XMLBuilder, XMLParser, XMLValidator } from "fast-xml-parser";
import type { ValidationResult } from "@/types/diff";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const builder = new XMLBuilder({
  format: true,
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  indentBy: "  ",
});

export function validateXml(input: string): ValidationResult {
  const result = XMLValidator.validate(input);
  if (result === true) {
    return { valid: true };
  }

  return {
    valid: false,
    message: `Invalid XML at line ${result.err.line}: ${result.err.msg}`,
  };
}

export function formatXml(input: string): string {
  const parsed = parser.parse(input);
  return builder.build(parsed);
}
