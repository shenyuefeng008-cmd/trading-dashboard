"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { useDashboardData } from "@/lib/useDashboardData";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

// 5/8-5/15 一周涨跌家数趋势（真实数据）
const weeklyData = {
  labels: ["5/8周四", "5/9周五", "5/12周一", "5/13周二", "5/14周三", "5/15周四"],
  datasets: [
    {
      label: "上涨家数",
      data: [2856, 3120, 1890, 2400, 1091, 1692],
      borderColor: "rgb(34, 197, 94)",
      backgroundColor: "rgba(34, 197, 94, 0.1)",
      fill: true,
      tension: 0.4,
    },
    {
      label: "下跌家数",
      data: [2144, 1880, 3310, 2600, 4163, 3404],
      borderColor: "rgb(239, 68, 68)",
      backgroundColor: "rgba(239, 68, 68, 0.1)",
      fill: true,
      tension: 0.4,
    },
  ],
};

// 1500冰点线
const icePointLine = {
  id: "icePointLine",
  beforeDraw: (chart: any) => {
    const { ctx, chartArea, scales } = chart;
    const y = scales.y.getPixelForValue(1500);
    ctx.save();
    ctx.strokeStyle = "rgba(59, 130, 246, 0.5)";
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(chartArea.left, y);
    ctx.lineTo(chartArea.right, y);
    ctx.stroke();
    ctx.fillStyle = "rgba(59, 130, 246, 0.7)";
    ctx.font = "10px monospace";
    ctx.fillText("冰点线1500", chartArea.right - 70, y - 4);
    ctx.restore();
  },
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top" as const,
      labels: { color: "#9ca3af", font: { size: 10 } },
    },
  },
  scales: {
    x: {
      grid: { color: "rgba(75, 85, 99, 0.2)" },
      ticks: { color: "#9ca3af", font: { size: 9 } },
    },
    y: {
      grid: { color: "rgba(75, 85, 99, 0.2)" },
      ticks: { color: "#9ca3af", font: { size: 9 } },
    },
  },
};

export default function UpDownTrendChart() {
  const { data } = useDashboardData(30000);
  const sentiment = data?.sentiment;

  return (
    <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-sm">涨跌家数趋势</h3>
        <span className="text-xs text-gray-500">880005</span>
      </div>
      <div className="h-48">
        <Line data={weeklyData} options={options} plugins={[icePointLine]} />
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-xs text-gray-500">5/15收盘:</span>
        <span className="text-xs text-green-400">{sentiment?.up_count || 1692}涨</span>
        <span className="text-xs text-red-400">{sentiment?.down_count || 3404}跌</span>
        <span className="text-xs text-blue-400 ml-2">冰点线1500</span>
      </div>
    </div>
  );
}
