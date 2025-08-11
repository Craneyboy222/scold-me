import React from 'react';

interface SortOption {
  label: string;
  value: string;
}

interface SortProps {
  options: SortOption[];
  selectedValue: string;
  onSortChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selectedValue, onSortChange }) => {
  return (
    <select
      value={selectedValue}
      onChange={(e) => onSortChange(e.target.value)}
      className='border p-2 rounded-md'
      aria-label='Sort Options'>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;