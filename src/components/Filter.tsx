import React from 'react';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterProps {
  options: FilterOption[];
  selectedValue: string;
  onFilterChange: (value: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selectedValue, onFilterChange }) => {
  return (
    <select
      value={selectedValue}
      onChange={(e) => onFilterChange(e.target.value)}
      className='border p-2 rounded-md'
      aria-label='Filter Options'>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Filter;