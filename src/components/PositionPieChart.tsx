"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { useDashboardData, safeParseJSON } from "@/lib/useDashboardData";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PositionPieChart() {
  const { data, loading } = useDashboardData(30000);
  const position = data?.position;
  const strategyPositions = safeParseJSON<Array<{dimension:string;percent:number;stocks:string[]}>>(position?.strategy_positions, []);

  const total = position?.total_percent || 0;
  const cash = position?.cash || 0;
  const dim10 = strategyPositions.find(s => s.dimension === '1.0')?.percent || 0;
  const dim20 = strategyPositions.find(s => s.dimension === '2.0')?.percent || 0;
  const dim30 = strategyPositions.find(s => s.dimension === '3.0')?.percent || 0;

  const chartData = {
    labels: ["1.0策略", "现金", "2.0策略", "3.0策略"],
    datasets: [{
      data: [dim10 || total, cash || (100 - total), dim20, dim30],
      backgroundColor: [
        "rgba(59, 130, 246, 0.8)",
        "rgba(75, 85, 99, 0.3)",
        "rgba(168, 85, 247, 0.8)",
        "rgba(34, 197, 94, 0.8)",
      ],
      borderColor: [
        "rgba(59, 130, 246, 1)",
        "rgba(75, 85, 99, 0.5)",
        "rgba(168, 85, 247, 1)",
        "rgba(34, 197, 94, 1)",
      ],
      borderWidth: 1,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: { color: "#9ca3af", font: { size: 10 }, padding: 10 },
      },
    },
    cutout: "65%",
  };

  if (loading) {
    return (
      <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
        <h3 className="text-white font-semibold text-sm mb-3">今日仓位管理</h3>
        <div className="h-48 bg-gray-800/30 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
      <h3 className="text-white font-semibold text-sm mb-3">今日仓位管理</h3>
      <div className="h-48 flex items-center justify-center">
        <Doughnut data={chartData} options={options} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="bg-gray-800/50 rounded p-2">
          <span className="text-gray-500">总仓位</span>
          <p className="text-white font-bold text-lg">{total}成</p>
        </div>
        <div className="bg-gray-800/50 rounded p-2">
          <span className="text-gray-500">剩余可用</span>
          <p className="text-green-400 font-bold text-lg">{cash}成</p>
        </div>
      </div>
    </div>
  );
}
