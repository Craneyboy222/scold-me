import React from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface CalendarProps {
  value: Date;
  onChange: (value: Date) => void;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ value, onChange, className }) => (
  <ReactCalendar
    onChange={onChange}
    value={value}
    className={`p-4 ${className}`}
    aria-label='Calendar widget'
  />
);

export default Calendar;
