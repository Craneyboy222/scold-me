import React from 'react';

interface StatsProps {
  title: string;
  value: number;
  unit?: string;
}

const Stats: React.FC<StatsProps> = ({ title, value, unit }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h3 className="text-lg font-medium text-gray-900">{title}</h3>
      <p className="text-2xl font-bold text-indigo-600">
        {value}
        {unit && <span className="text-base text-gray-600">{unit}</span>}
      </p>
    </div>
  );
};

export default Stats;
