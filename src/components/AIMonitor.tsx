"use client";
import { aiAlerts } from "@/data/mock";

export default function AIMonitor() {
  return (
    <div className="glass-card p-4 flex flex-col">
      <h3 className="text-sm font-semibold text-slate-300 mb-3">AI 监控</h3>
      <div className="space-y-2 overflow-y-auto flex-1 max-h-[280px] pr-1">
        {aiAlerts.map((a, i) => (
          <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800/80 transition-colors">
            <span className="text-base flex-shrink-0">{a.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-blue-400 mb-0.5">{a.type}</div>
              <div className="text-xs text-slate-300 truncate">{a.content}</div>
              <div className="text-[10px] text-slate-600 mt-0.5">{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
