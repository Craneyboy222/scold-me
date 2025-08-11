import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
}

const Metric: React.FC<MetricProps> = ({ label, value, change, changeType }) => {
  const changeColor = changeType === 'increase' ? 'text-green-500' : 'text-red-500';

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <div className="flex justify-between items-center">
        <h4 className="text-sm font-medium text-gray-500">{label}</h4>
        <span className={`text-sm ${changeColor}`}>{changeType === 'increase' ? '+' : '-'}{change}%</span>
      </div>
      <p className="text-xl font-semibold text-gray-900">{value}</p>
    </div>
  );
};

export default Metric;
