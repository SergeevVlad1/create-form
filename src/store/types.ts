
export type FieldType = 'text' | 'email' | 'textarea' | 'image' | 'select' | 'number' | 'date'

export interface ValidationRule {
  type: 'required' | 'minLength' | 'maxLength' | 'email' 
  value?: any
  message: string
  validator?: (value: any) => boolean | Promise<boolean>
}

export interface ImageConfig {
  maxSize?: number 
  allowedFormats?: string[]
  maxWidth?: number
  maxHeight?: number
  aspectRatio?: number 
  multiple?: boolean
}

export interface FieldConfig {
  name: string
  type: FieldType
  label: string
  placeholder?: string
  validation?: ValidationRule[]
  imageConfig?: ImageConfig 
  options?: { value: string; label: string }[] 
  defaultValue?: any
  text: string;
}

export interface FormConfig {
  fields: FieldConfig[]
  onSubmit: (data: FormData) => Promise<void> | void
  submitLabel?: string
  resetOnSubmit?: boolean
}

export type FormData = Record<string, any>

export type FormErrors = Record<string, string | undefined>

export type TouchedFields = Record<string, boolean>

export interface ImageState {
  file: File | null
  preview: string | null
  error: string | null
  uploading: boolean
}

