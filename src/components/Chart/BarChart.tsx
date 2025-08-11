import React from 'react';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

interface BarChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
    }[];
  };
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <Bar data={data} />
    </div>
  );
};

export default BarChart;
