import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { BarChart3 } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface AccuracyChartProps {
  accuracyHistory: number[];
}

export function AccuracyChart({ accuracyHistory }: AccuracyChartProps) {
  const labels = accuracyHistory.map((_, i) => `Attempt ${i + 1}`);

  const data = {
    labels,
    datasets: [
      {
        label: 'Accuracy %',
        data: accuracyHistory,
        backgroundColor: 'rgba(0, 255, 255, 0.6)',
        borderColor: 'rgba(0, 255, 255, 1)',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(30, 35, 60, 0.95)',
        titleColor: '#fff',
        bodyColor: '#00ffff',
        borderColor: 'rgba(0, 255, 255, 0.3)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
          font: {
            size: 11,
          },
          callback: (value: number | string) => `${value}%`,
        },
      },
    },
  };

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-4">
        <BarChart3 className="w-5 h-5 text-primary" />
        Accuracy Graph
      </h2>

      <div className="h-[250px]">
        {accuracyHistory.length > 0 ? (
          <Bar data={data} options={options} />
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-muted-foreground">
              Complete some attempts to see your progress chart
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
