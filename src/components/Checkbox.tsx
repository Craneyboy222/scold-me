import React from 'react';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange, ariaLabel }) => (
  <div className="flex items-center mb-4">
    <input
      type="checkbox"
      id={label}
      checked={checked}
      onChange={onChange}
      aria-label={ariaLabel}
      className="mr-2 leading-tight"
    />
    <label className="text-gray-700" htmlFor={label}>
      {label}
    </label>
  </div>
);

export default Checkbox;
