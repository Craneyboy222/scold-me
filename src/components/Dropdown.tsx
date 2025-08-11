import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

type DropdownProps = {
  label: string;
  options: { value: string; label: string }[];
  onSelect: (value: string) => void;
  className?: string;
};

const Dropdown: React.FC<DropdownProps> = ({ label, options, onSelect, className }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (value: string) => {
    onSelect(value);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} aria-haspopup="listbox" aria-expanded={isOpen} aria-label="Dropdown Menu">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gray-200 text-left px-4 py-2 rounded"
      >
        {label}
      </button>
      {isOpen && (
        <ul className="absolute w-full mt-2 bg-white border border-gray-300 rounded shadow-lg">
          {options.map((option, index) => (
            <li
              key={index}
              className="cursor-pointer px-4 py-2 hover:bg-gray-100"
              onClick={() => handleSelect(option.value)}
              role="option"
              aria-selected={false}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;