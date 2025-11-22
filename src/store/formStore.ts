import { makeAutoObservable } from "mobx";

import type {
  FieldConfig,
  FormData,
  FormErrors,
  TouchedFields,
  ImageState,
} from "./types";
import { ValidateInput } from "../utils/validators";

export class FormStore {
  values: FormData = {};
  errors: FormErrors = {};
  touched: TouchedFields = {};
  isSubmitting = false;
  imageStates: Record<string, ImageState> = {};

  fields: FieldConfig[];

  constructor(fields: FieldConfig[]) {
    this.fields = fields;
    makeAutoObservable(this);
    this.initializeForm();
  }

  private initializeForm() {
    const values: FormData = {};
    const errors: FormErrors = {};
    const touched: TouchedFields = {};
    const imageStates: Record<string, ImageState> = {};

    this.fields.forEach((field) => {
      values[field.name] = field.defaultValue ?? "";
      errors[field.name] = undefined;
      touched[field.name] = false;

      if (field.type === "image") {
        imageStates[field.name] = {
          file: null,
          preview: "",
          error: null,
          uploading: false,
        };
      }
    });

    this.values = values;
    this.errors = errors;
    this.touched = touched;
    this.imageStates = imageStates;
  }

  setFieldValue(name: string, value: any) {
    this.values[name] = value;
    if (this.touched[name]) {
      this.validateField(name);
    }
  }

  

  setFieldTouched(name: string) {
    this.touched[name] = true;
    this.validateField(name);
  }

  setFieldError(name: string, error: string | undefined) {
    this.errors[name] = error;
  }

  async validateField(name: string): Promise<boolean> {
    const field = this.fields.find((field) => field.name === name);
    if (!field) return true;

    const value = this.values[name];

    if (!field.validation || field.validation.length === 0) {
      this.errors[name] = undefined;
      return true;
    }

    for (const rule of field.validation) {
      const errors = ValidateInput(value, rule);
      if (errors.length > 0) {
        this.errors[name] = errors[0];
        this.isSubmitting = true;
        return false;
      }
    }

    this.errors[name] = undefined;
    this.isSubmitting = false

    return true;
  }


  
  async validateForm(): Promise<boolean> {
    this.fields.forEach((field) => {
      this.touched[field.name] = true;
    });

    const validationResults = await Promise.all(
      this.fields.map((field) => this.validateField(field.name))
    );

    return validationResults.every((isValid) => isValid);
  }

  reset() {
    this.initializeForm();
  }
}


