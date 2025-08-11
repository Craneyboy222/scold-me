import React from 'react';

interface TextareaProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  ariaLabel?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, value, onChange, placeholder, required, ariaLabel }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={label}>
      {label}
    </label>
    <textarea
      id={label}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      aria-label={ariaLabel}
      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
    />
  </div>
);

export default Textarea;
