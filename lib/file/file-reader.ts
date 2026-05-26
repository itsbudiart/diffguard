import { ACCEPTED_EXTENSIONS, MAX_FILE_SIZE } from "@/constants/file";

export type FileValidationResult = {
  ok: boolean;
  message?: string;
};

function getExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf(".");
  if (dotIndex < 0) return "";
  return fileName.slice(dotIndex).toLowerCase();
}

function looksBinary(content: string): boolean {
  // Null bytes are a strong indicator of binary files.
  return /\x00/.test(content);
}

export function validateFileMeta(file: File): FileValidationResult {
  if (file.size === 0) {
    return { ok: false, message: "Empty files cannot be compared." };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { ok: false, message: "File size exceeds 2 MB." };
  }

  const ext = getExtension(file.name);
  if (!ACCEPTED_EXTENSIONS.includes(ext as (typeof ACCEPTED_EXTENSIONS)[number])) {
    return { ok: false, message: `Extension ${ext || "(none)"} is not supported.` };
  }

  return { ok: true };
}

export function validateFileContent(content: string): FileValidationResult {
  if (looksBinary(content)) {
    return { ok: false, message: "Binary file content is not supported." };
  }

  return { ok: true };
}

export async function readTextFile(file: File): Promise<string> {
  return file.text();
}
