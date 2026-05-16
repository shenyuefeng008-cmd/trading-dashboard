"use client";
import ReactECharts from "echarts-for-react";
import { marketTrend } from "@/data/mock";

export default function MarketTrendChart() {
  const option = {
    tooltip: { trigger: "axis" },
    grid: { top: 20, right: 15, bottom: 30, left: 50 },
    xAxis: { type: "category", data: marketTrend.map((d) => d.date), axisLine: { lineStyle: { color: "#1e293b" } }, axisLabel: { color: "#64748b", fontSize: 10 } },
    yAxis: { type: "value", splitLine: { lineStyle: { color: "#1e293b" } }, axisLabel: { color: "#64748b", fontSize: 10 } },
    series: [
      {
        name: "上涨", type: "line", smooth: true, data: marketTrend.map((d) => d.up),
        lineStyle: { color: "#ef4444", width: 2 },
        areaStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: "rgba(239,68,68,0.3)" }, { offset: 1, color: "rgba(239,68,68,0)" }] } },
        symbol: "none",
      },
      {
        name: "下跌", type: "line", smooth: true, data: marketTrend.map((d) => d.down),
        lineStyle: { color: "#22c55e", width: 2 },
        areaStyle: { color: { type: "linear", x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: "rgba(34,197,94,0.3)" }, { offset: 1, color: "rgba(34,197,94,0)" }] } },
        symbol: "none",
      },
    ],
    visualMap: { show: false, pieces: [{ gt: 0, lte: 1500, color: "#ef4444" }, { gt: 1500, lte: 3500, color: "#eab308" }, { gt: 3500, color: "#f97316" }] },
    markLine: { silent: true },
  };

  return (
    <div className="glass-card p-4">
      <h3 className="text-sm font-semibold text-slate-300 mb-2">市场趋势</h3>
      <ReactECharts option={option} style={{ height: 300 }} />
    </div>
  );
}
