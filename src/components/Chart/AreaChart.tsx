import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';

interface AreaChartProps {
  data: ChartData<'line', number[]>;
  options?: ChartOptions<'line'>;
  ariaLabel?: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, ariaLabel }) => {
  const defaultOptions: ChartOptions<'line'> = {
    ...options,
    elements: {
      line: {
        tension: 0.4,
        backgroundColor: 'rgba(75,192,192,0.4)',
        borderColor: 'rgba(75,192,192,1)',
        borderWidth: 1,
      },
      point: {
        radius: 2,
      },
    },
    scales: {
      x: {
        type: 'linear',
        beginAtZero: true,
      },
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="w-full h-64">
      <Line data={data} options={defaultOptions} aria-label={ariaLabel} role="img" />
    </div>
  );
};

export default AreaChart;
