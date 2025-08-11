/* Validation types */

/**
 * Represents a validation error for a field.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents the result of a validation check.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}