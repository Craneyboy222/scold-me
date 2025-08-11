import { useState, useEffect } from 'react';

interface ValidationHook {
  errors: { [key: string]: string };
  validate: (fields: { [key: string]: any }) => boolean;
}

export const useValidation = (rules: { [key: string]: (value: any) => string | null }): ValidationHook => {
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (fields: { [key: string]: any }): boolean => {
    const newErrors: { [key: string]: string } = {};
    Object.keys(fields).forEach(key => {
      const error = rules[key](fields[key]);
      if (error) {
        newErrors[key] = error;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return { errors, validate };
};