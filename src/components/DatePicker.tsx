import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  selected: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const CustomDatePicker: React.FC<DatePickerProps> = ({ selected, onChange, className }) => (
  <DatePicker
    selected={selected}
    onChange={onChange}
    className={`border p-2 ${className}`}
    aria-label='Date picker'
  />
);

export default CustomDatePicker;
