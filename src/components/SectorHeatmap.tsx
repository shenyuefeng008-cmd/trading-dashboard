"use client";
import ReactECharts from "echarts-for-react";
import { sectors } from "@/data/mock";

export default function SectorHeatmap() {
  const option = {
    series: [{
      type: "treemap",
      roam: false,
      nodeClick: false,
      breadcrumb: { show: false },
      itemStyle: { borderColor: "#0a0e1a", borderWidth: 2, gapWidth: 2 },
      label: { show: true, fontSize: 10, color: "#e2e8f0", formatter: (p: any) => `${p.name}\n${p.data.change > 0 ? "+" : ""}${p.data.change}%` },
      data: sectors.map((s) => ({
        name: s.name,
        value: s.amount,
        change: s.change,
        itemStyle: {
          color: s.change >= 0
            ? `rgba(239, 68, 68, ${Math.min(Math.abs(s.change) / 5, 0.8)})`
            : `rgba(34, 197, 94, ${Math.min(Math.abs(s.change) / 5, 0.8)})`,
        },
      })),
    }],
  };

  return (
    <div className="glass-card p-4">
      <h3 className="text-sm font-semibold text-slate-300 mb-2">板块热度</h3>
      <ReactECharts option={option} style={{ height: 320 }} />
    </div>
  );
}
