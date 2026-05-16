"use client";

import ReactECharts from "echarts-for-react";
import { useDashboardData } from "@/lib/useDashboardData";

export default function SentimentGauge() {
  const { data, loading } = useDashboardData(30000);

  const sentiment = data?.sentiment;

  const option = {
    series: [{
      type: "gauge",
      startAngle: 200,
      endAngle: -20,
      min: 0,
      max: 5000,
      splitNumber: 5,
      itemStyle: { color: "#3b82f6" },
      progress: { show: true, width: 14 },
      pointer: { length: "55%", width: 5, itemStyle: { color: "#3b82f6" } },
      axisLine: {
        lineStyle: {
          width: 14,
          color: [[0.3, "#ef4444"], [0.5, "#eab308"], [0.7, "#f97316"], [1, "#ef4444"]],
        },
      },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { color: "#64748b", fontSize: 10, distance: 18 },
      detail: {
        valueAnimation: true,
        fontSize: 28,
        fontWeight: "bold",
        color: "#e2e8f0",
        offsetCenter: [0, "60%"],
        formatter: "{value}",
      },
      data: [{ value: sentiment?.up_count || 0 }],
    }],
  };

  if (loading) {
    return (
      <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800 animate-pulse">
        <h3 className="text-white font-semibold text-sm mb-2">情绪温度计</h3>
        <div className="h-64 bg-gray-800/30 rounded" />
      </div>
    );
  }

  return (
    <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
      <h3 className="text-white font-semibold text-sm mb-2">情绪温度计</h3>
      <ReactECharts option={option} style={{ height: 200 }} />
      <div className="grid grid-cols-4 gap-2 mt-2 text-center">
        <div>
          <div className="text-lg font-bold text-green-400">{sentiment?.limit_up || 0}</div>
          <div className="text-[10px] text-slate-500">涨停</div>
        </div>
        <div>
          <div className="text-lg font-bold text-red-400">{sentiment?.limit_down || 0}</div>
          <div className="text-[10px] text-slate-500">跌停</div>
        </div>
        <div>
          <div className="text-lg font-bold text-blue-400">{(sentiment?.up_count || 0).toLocaleString()}</div>
          <div className="text-[10px] text-slate-500">上涨</div>
        </div>
        <div>
          <div className="text-lg font-bold text-slate-400">{sentiment?.broken_rate?.toFixed(1) || '--'}%</div>
          <div className="text-[10px] text-slate-500">炸板率</div>
        </div>
      </div>
    </div>
  );
}
