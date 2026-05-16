"use client";
import ReactECharts from "echarts-for-react";
import { positions } from "@/data/mock";

export default function PositionManager() {
  const pieOption = {
    series: [{
      type: "pie",
      radius: ["55%", "75%"],
      center: ["50%", "50%"],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 4, borderColor: "#0a0e1a", borderWidth: 2 },
      label: { show: true, position: "center", formatter: `${positions.totalPercent}%\n仓位`, fontSize: 14, fontWeight: "bold", color: "#e2e8f0", lineHeight: 18 },
      data: [
        { value: positions.stocks[0].percent, name: "润泽科技", itemStyle: { color: "#3b82f6" } },
        { value: positions.stocks[1].percent, name: "科士达", itemStyle: { color: "#8b5cf6" } },
        { value: positions.stocks[2].percent, name: "中天科技", itemStyle: { color: "#06b6d4" } },
        { value: positions.cash, name: "现金", itemStyle: { color: "#1e293b" } },
      ],
    }],
  };

  return (
    <div className="glass-card p-4">
      <h3 className="text-sm font-semibold text-slate-300 mb-2">仓位管理</h3>
      <ReactECharts option={pieOption} style={{ height: 160 }} />
      <div className="space-y-1.5 mt-2">
        {positions.stocks.map((s) => (
          <div key={s.code} className="flex items-center justify-between text-xs">
            <span className="text-slate-300">{s.name}</span>
            <span className="text-slate-500">{s.percent}%</span>
            <span className={s.pnl >= 0 ? "text-red-400" : "text-green-400"}>{s.pnl >= 0 ? "+" : ""}{s.pnl.toFixed(2)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
