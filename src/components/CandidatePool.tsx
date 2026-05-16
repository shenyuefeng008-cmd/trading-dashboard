"use client";
import { candidates } from "@/data/mock";

const dimColors: Record<string, string> = { "1.0": "text-red-400 bg-red-500/10", "2.0": "text-blue-400 bg-blue-500/10", "3.0": "text-green-400 bg-green-500/10" };

export default function CandidatePool() {
  return (
    <div className="glass-card p-4">
      <h3 className="text-sm font-semibold text-slate-300 mb-3">候选池</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-slate-500 border-b border-slate-800">
              <th className="text-left pb-2 font-medium">名称</th>
              <th className="text-left pb-2 font-medium">代码</th>
              <th className="text-left pb-2 font-medium">维度</th>
              <th className="text-left pb-2 font-medium">信号</th>
              <th className="text-left pb-2 font-medium">置信度</th>
              <th className="text-left pb-2 font-medium">建议</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((c) => (
              <tr key={c.code} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                <td className="py-2 text-slate-300 font-semibold">{c.name}</td>
                <td className="py-2 text-slate-500">{c.code}</td>
                <td className="py-2"><span className={`text-[10px] px-1.5 py-0.5 rounded ${dimColors[c.dim]}`}>{c.dim}</span></td>
                <td className="py-2 text-slate-400">{c.signal}</td>
                <td className="py-2">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-blue-500" style={{ width: `${c.confidence}%` }} />
                    </div>
                    <span className="text-slate-400">{c.confidence}%</span>
                  </div>
                </td>
                <td className="py-2 text-slate-400">{c.advice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
