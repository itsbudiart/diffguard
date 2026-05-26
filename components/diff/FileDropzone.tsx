"use client";

import type { ChangeEvent } from "react";
import type { UploadedFileInfo } from "@/types/diff";
import { readTextFile, validateFileContent, validateFileMeta } from "@/lib/file/file-reader";

type FileDropzoneProps = {
  side: "left" | "right";
  onFileLoaded: (content: string, fileInfo: UploadedFileInfo) => void;
  onError: (message: string) => void;
  fileInfo?: UploadedFileInfo;
};

export function FileDropzone({ side, onFileLoaded, onError, fileInfo }: FileDropzoneProps) {
  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const metaCheck = validateFileMeta(file);
    if (!metaCheck.ok) {
      onError(metaCheck.message || "Invalid file.");
      return;
    }

    const content = await readTextFile(file);
    const contentCheck = validateFileContent(content);
    if (!contentCheck.ok) {
      onError(contentCheck.message || "Invalid file content.");
      return;
    }

    onFileLoaded(content, { name: file.name, size: file.size, type: file.type });
  }

  return (
    <div className="upload-card">
      <label className="upload-label" htmlFor={`file-${side}`}>
        Upload {side === "left" ? "left" : "right"} file
      </label>
      <input id={`file-${side}`} type="file" onChange={handleFile} />
      {fileInfo ? (
        <p className="upload-meta">
          {fileInfo.name} - {(fileInfo.size / 1024).toFixed(1)} KB
        </p>
      ) : null}
    </div>
  );
}
