
import { useState } from "react";
import type { ImageConfig } from "../../store/types";
import { createImagePreview } from "../../utils/imageUtils";

interface ImageUploaderProps {
  name: string;
  label: string;
  config?: ImageConfig;
  value?: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}

export function ImageUploader({
  name,
  label,
  config,
  value,
  onChange,
  error,
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const previewUrl = await createImagePreview(file);
      setPreview(previewUrl);
      onChange(file); 
    } catch (err) {
      console.error("Ошибка загрузки изображения:", err);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onChange(null);
  };

  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />
      {preview && (
        <div>
          <img src={preview} alt="Preview" style={{ maxWidth: '200px', maxHeight: '200px', display: 'block', marginTop: '8px' }} />
          <button type="button" onClick={handleRemove} style={{ marginTop: '8px' }}>
            Удалить
          </button>
        </div>
      )}
      {error && <span style={{ color: 'red', display: 'block', marginTop: '8px' }}>{error}</span>}
    </div>
  );
}
