import { useState, useCallback } from "react";
import { uploadPDF } from "../services/storage.service.ts";

interface FileUploadState {
  uploading: boolean;
  progress: number;
  url: string | null;
  error: string | null;
}

export function useFileUpload() {
  const [state, setState] = useState<FileUploadState>({
    uploading: false,
    progress: 0,
    url: null,
    error: null,
  });

  const upload = useCallback(async (file: File, path: string) => {
    setState({ uploading: true, progress: 0, url: null, error: null });
    try {
      const url = await uploadPDF(file, path, (progress) => {
        setState((prev) => ({ ...prev, progress }));
      });
      setState({ uploading: false, progress: 100, url, error: null });
      return url;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upload failed";
      setState({ uploading: false, progress: 0, url: null, error: message });
      throw err;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ uploading: false, progress: 0, url: null, error: null });
  }, []);

  return { ...state, upload, reset };
}
