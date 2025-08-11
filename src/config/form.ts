/* Form configuration */
export const FORM_CONFIG = {
  validationMessages: {
    required: 'This field is required.',
    email: 'Please enter a valid email address.',
    minLength: 'This field must be at least {min} characters long.',
  },
  passwordPolicy: {
    minLength: 8,
    requireNumbers: true,
    requireSpecialCharacters: true,
  },
};