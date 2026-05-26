export type DiffMode = "text" | "json" | "yaml" | "xml" ;

export type DiffChangeType = "added" | "removed" | "unchanged";

export type DiffOptions = {
  ignoreWhitespace: boolean;
  ignoreCase: boolean;
  ignoreEmptyLines: boolean;
};

export type DiffLine = {
  type: DiffChangeType;
  value: string;
  leftLineNumber?: number;
  rightLineNumber?: number;
};

export type ValidationResult = {
  valid: boolean;
  message?: string;
};

export type UploadedFileInfo = {
  name: string;
  size: number;
  type: string;
};

export type JsonDiffItem = {
  path: string;
  type: "added" | "removed" | "changed";
  oldValue?: unknown;
  newValue?: unknown;
};
