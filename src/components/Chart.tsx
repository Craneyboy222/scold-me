import React from 'react';
import { Line } from 'react-chartjs-2';

interface ChartProps {
  data: any;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => (
  <div className={`chart-container ${className}`} aria-label='Data visualization'>
    <Line data={data} options={options} />
  </div>
);

export default Chart;
