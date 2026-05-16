"use client";

import { useDashboardData, safeParseJSON } from "@/lib/useDashboardData";

const typeColors: Record<string, string> = { "买点": "bg-green-500/20 text-green-400", "卖点": "bg-red-500/20 text-red-400", "告警": "bg-yellow-500/20 text-yellow-400" };
const levelColors: Record<string, string> = { red: "bg-red-500", green: "bg-green-500", yellow: "bg-yellow-500", danger: "bg-red-500" };

export default function SignalFeed() {
  const { data, loading } = useDashboardData(30000);

  const signals = data?.signals || [];

  if (loading || signals.length === 0) {
    return (
      <div className="glass-card p-4 flex flex-col">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">实时信号</h3>
        <div className="space-y-2 overflow-y-auto flex-1 max-h-[280px] pr-1">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="h-10 bg-slate-800/30 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-4 flex flex-col">
      <h3 className="text-sm font-semibold text-slate-300 mb-3">实时信号</h3>
      <div className="space-y-2 overflow-y-auto flex-1 max-h-[280px] pr-1">
        {signals.map((s, i) => (
          <div key={s.id || i} className={`flex items-start gap-2 p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800/80 transition-colors ${i === 0 ? "signal-enter" : ""}`}>
            <span className={`w-2 h-2 mt-1.5 rounded-full flex-shrink-0 ${levelColors[s.level] || "bg-gray-500"}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${typeColors[s.type] || "bg-gray-500/20 text-gray-400"}`}>{s.type}</span>
                <span className="text-[10px] text-slate-600">{s.time}</span>
                {s.dimension && <span className="text-[10px] text-slate-700">{s.dimension}</span>}
              </div>
              <div className="text-xs text-slate-300 truncate">{s.content}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
