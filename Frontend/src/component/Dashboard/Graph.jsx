import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip
);

const Graph = ({ graphData = [] }) => {
  const data = {
    labels: graphData.map((item) => item.clickDate),

    datasets: [
      {
        label: "Total Clicks",
        data: graphData.map((item) => item.count),

        backgroundColor: "#3B82F6",
        borderRadius: 8,

        maxBarThickness: 60, // important
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "#fff",
        },
      },
    },

    scales: {
      x: {
        offset: true, // important

        ticks: {
          color: "#94A3B8",
        },

        grid: {
          display: false,
        },
      },

      y: {
        beginAtZero: true,

        ticks: {
          color: "#94A3B8",
          stepSize: 1,
        },

        grid: {
          color: "rgba(255,255,255,0.05)",
        },
      },
    },
  };

  return (
    <div className="h-[300px] w-full">
      <Bar data={data} options={options} />
    </div>
  );
};

export default Graph;