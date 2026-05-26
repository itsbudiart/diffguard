import yaml from "js-yaml";
import type { ValidationResult } from "@/types/diff";

export function validateYaml(input: string): ValidationResult {
  try {
    yaml.load(input);
    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      message: error instanceof Error ? error.message : "Invalid YAML",
    };
  }
}

export function formatYaml(input: string): string {
  const parsed = yaml.load(input);
  return yaml.dump(parsed, { indent: 2, lineWidth: 100 });
}
