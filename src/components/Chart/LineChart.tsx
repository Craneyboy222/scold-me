import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

interface LineChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }[];
  };
}

const LineChart: React.FC<LineChartProps> = ({ data }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <Line data={data} />
    </div>
  );
};

export default LineChart;
