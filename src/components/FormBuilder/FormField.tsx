
import type { FieldConfig } from "../../store/types";
import { Input } from "../ui/Input";
import { ImageUploader } from "./ImageUploader";

export interface FormFieldProps {
  config: FieldConfig;
  value: any;
  error?: string;
  touched?: boolean;
  onChange: (value: any) => void;
  onBlur: () => void;
}

export function FormField({
  config,
  value,
  error,
  touched,
  onChange,
  onBlur,
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={config.name}>{config.label}</label>

      {config.type === "image" && (
        <ImageUploader
          name={config.name}
          label={config.label}
          onChange={onChange}
          value={value}
        />
      )}

      <Input
        id={config.name}
        name={config.name}
        type={config.type}
        value={value ?? ""}
        onChange={(val) => onChange(val)}
        onBlur={onBlur}
        placeholder={config.placeholder}
        label={config.label}
      />
      {touched && error && <span role="alert">{error}</span>}
    </div>
  );
}
