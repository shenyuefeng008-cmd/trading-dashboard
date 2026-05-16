"use client";
import { useState, useEffect } from "react";
import { sentimentData, indices } from "@/data/mock";

const phaseColors: Record<string, string> = {
  "冰点": "bg-red-500/20 text-red-400 border-red-500/30",
  "修复": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "普涨": "bg-green-500/20 text-green-400 border-green-500/30",
  "高潮": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "退潮": "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

export default function TopBar() {
  const [time, setTime] = useState("");
  const isTrading = true;

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("zh-CN", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center justify-between px-5 py-3 glass-card mb-4">
      <div className="flex items-center gap-4">
        <span className={`text-xs px-3 py-1 rounded-full border ${phaseColors[sentimentData.phase]}`}>
          {sentimentData.phase}
        </span>
        <span className="text-xs text-slate-400">情绪周期</span>
        <span className="text-sm text-slate-300 font-mono">{time}</span>
        <span className={`text-xs px-2 py-0.5 rounded ${isTrading ? "bg-green-500/20 text-green-400" : "bg-slate-600 text-slate-400"}`}>
          {isTrading ? "● 交易中" : "○ 已收盘"}
        </span>
      </div>
      <div className="flex items-center gap-6">
        {indices.map((idx) => (
          <div key={idx.name} className="text-right">
            <div className="text-xs text-slate-400">{idx.name}</div>
            <div className="text-sm font-bold text-slate-200">{idx.value.toFixed(2)}</div>
            <div className={`text-xs font-semibold ${idx.change >= 0 ? "text-red-400" : "text-green-400"}`}>
              {idx.change >= 0 ? "+" : ""}{idx.change.toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
