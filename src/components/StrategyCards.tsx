"use client";
import { strategies } from "@/data/mock";

const colorMap: Record<string, { border: string; bg: string; bar: string; text: string }> = {
  red: { border: "border-red-500/30", bg: "bg-red-500/10", bar: "bg-red-500", text: "text-red-400" },
  blue: { border: "border-blue-500/30", bg: "bg-blue-500/10", bar: "bg-blue-500", text: "text-blue-400" },
  green: { border: "border-green-500/30", bg: "bg-green-500/10", bar: "bg-green-500", text: "text-green-400" },
};

export default function StrategyCards() {
  return (
    <div className="space-y-3">
      {strategies.map((s) => {
        const c = colorMap[s.color];
        return (
          <div key={s.id} className={`glass-card p-3 border ${c.border}`}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold ${c.text}`}>{s.id}</span>
                <span className="text-xs font-semibold text-slate-300">{s.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${s.status === "活跃" ? "bg-green-500/20 text-green-400" : "bg-slate-600 text-slate-400"}`}>
                  {s.status}
                </span>
              </div>
              <span className="text-xs text-slate-500">{s.confidence}%</span>
            </div>
            <div className="text-[10px] text-slate-500 mb-2">{s.desc}</div>
            <div className="w-full h-1.5 rounded-full bg-slate-800">
              <div className={`h-full rounded-full ${c.bar}`} style={{ width: `${s.confidence}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
