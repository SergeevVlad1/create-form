// Хук для работы с загрузкой изображений

import { useCallback } from "react";
import type { ImageConfig } from "../store/types";
import { createImagePreview } from "../utils/imageUtils";

export function useImageUpload(file: File) {
  const handleFileSelect = useCallback(
    async (
      onSuccess: (file: File, preview: string) => void,
      onError: (error: string) => void
    ) => {
      try {
        const preview = await createImagePreview(file);
        onSuccess(file, preview);
      } catch {
        onError("Не удалось загрузить изображение");
      }
    },
    [file]
  );
  return {handleFileSelect};
}
