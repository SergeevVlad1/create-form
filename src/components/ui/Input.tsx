import type { FieldType } from "../../store/types";

interface InputProps {
  type: FieldType
  onChange: (value: string) => void
  onBlur?: () => void
  label: string
  value?: string
  placeholder?: string
  name?: string
  id?: string
}

export const Input = ({ id, type, onChange, onBlur, label, value, placeholder, name }: InputProps) => {
  return (
    <div>
      <label htmlFor={id || name}>{label}</label>
      <input
        id={id || name}
        name={name}
        type={type}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
      />
    </div>
  )
}
