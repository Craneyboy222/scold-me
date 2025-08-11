import React from 'react';
import { TimePicker as AntTimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value: moment.Moment;
  onChange: (time: moment.Moment) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => (
  <AntTimePicker
    value={value}
    onChange={onChange}
    className={`w-full ${className}`}
    aria-label='Time picker'
  />
);

export default TimePicker;
