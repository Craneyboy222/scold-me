import React from 'react';

interface RadioProps {
  name: string;
  options: { label: string; value: string }[];
  selectedValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel?: string;
}

const Radio: React.FC<RadioProps> = ({ name, options, selectedValue, onChange, ariaLabel }) => (
  <div className="mb-4" role="radiogroup" aria-label={ariaLabel}>
    {options.map((option) => (
      <div key={option.value} className="flex items-center">
        <input
          type="radio"
          id={option.value}
          name={name}
          value={option.value}
          checked={selectedValue === option.value}
          onChange={onChange}
          className="mr-2 leading-tight"
        />
        <label htmlFor={option.value} className="text-gray-700">
          {option.label}
        </label>
      </div>
    ))}
  </div>
);

export default Radio;
