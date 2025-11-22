import type { ValidationRule } from "../store/types";

export const ValidateInput = (value: any, rule: ValidationRule): string[] => {
  const errors: string[] = [];

  switch (rule.type) {
    case "required": {
      if (!value && value !== 0) {
        errors.push(rule.message);
      } else if (typeof value === 'string' && value.trim() === '') {
        errors.push(rule.message);
      }
      break;
    }
    case "minLength": {
      if (typeof value === 'string' && value.length < (rule.value ?? 0)) {
        errors.push(rule.message);
      }
      break;
    }
    case "maxLength": {
      if (typeof value === 'string' && value.length > (rule.value ?? Infinity)) {
        errors.push(rule.message);
      }
      break;
    }
    case "email": {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (typeof value === 'string' && value.trim() !== '' && !emailRegex.test(value)) {
        errors.push(rule.message);
      }
      break;
    }
  }

  return errors;
};