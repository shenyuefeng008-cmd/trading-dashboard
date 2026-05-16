"use client";

import { motion } from "framer-motion";
import { useDashboardData, safeParseJSON } from "@/lib/useDashboardData";

const borderColors: Record<string, string> = {
  "1.0": "border-blue-500",
  "2.0": "border-purple-500/30",
  "3.0": "border-gray-600/30",
};

const statusColors: Record<string, string> = {
  "激活": "bg-green-500",
  "休眠": "bg-gray-500",
  "休眠(冰点熔断)": "bg-red-500/80",
};

export default function StrategyEngineCards() {
  const { data, loading } = useDashboardData(30000);

  const strategies = data?.strategies || [];

  if (loading || strategies.length === 0) {
    return (
      <div className="grid grid-cols-3 gap-4 mb-4">
        {[1,2,3].map(i => <div key={i} className="bg-[#0f1629] rounded-xl border border-gray-800 h-64 animate-pulse" />)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-4 mb-4">
      {strategies.map((strategy, index) => {
        const signals = safeParseJSON<Array<{time:string;content:string;type:string}>>(strategy.signals, []);
        const candidates = safeParseJSON<Array<{name:string;code?:string;pattern:string;position:string;status:string}>>(strategy.candidates, []);

        return (
          <motion.div
            key={strategy.code}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className={`bg-[#0f1629] rounded-xl border ${borderColors[strategy.code] || "border-gray-800"} overflow-hidden`}
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-bold">{strategy.code} {strategy.name}</h3>
                <span className={`${statusColors[strategy.status] || "bg-gray-500"} px-2 py-0.5 rounded text-xs text-white`}>
                  {strategy.status}
                </span>
              </div>
            </div>

            {/* Today's Signals */}
            <div className="p-4 border-b border-gray-800">
              <h4 className="text-gray-400 text-xs mb-2">今日信号</h4>
              <div className="space-y-1">
                {signals.map((signal, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span className="text-gray-600 font-mono">{signal.time}</span>
                    <span className={`${
                      signal.type === "success" ? "text-green-400" :
                      signal.type === "warning" ? "text-yellow-400" :
                      signal.type === "danger" ? "text-red-400" : "text-gray-400"
                    }`}>
                      {signal.content}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Candidate Stocks Table */}
            <div className="p-4">
              <h4 className="text-gray-400 text-xs mb-2">候选股</h4>
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-gray-500 border-b border-gray-800">
                    <th className="text-left py-1">股票</th>
                    <th className="text-left py-1">模式</th>
                    <th className="text-center py-1">仓位</th>
                    <th className="text-right py-1">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {candidates.map((stock, i) => (
                    <tr key={i} className="border-b border-gray-800/50">
                      <td className="py-1.5 text-white">{stock.name}</td>
                      <td className="py-1.5 text-gray-400">{stock.pattern}</td>
                      <td className="py-1.5 text-center text-yellow-400">{stock.position}</td>
                      <td className="py-1.5 text-right text-gray-300">{stock.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Metrics */}
            <div className="px-4 py-2 bg-gray-800/30 flex justify-around text-xs">
              <div className="text-center">
                <span className="text-gray-500">胜率</span>
                <p className="text-green-400 font-bold">{strategy.win_rate}%</p>
              </div>
              <div className="text-center">
                <span className="text-gray-500">均盈</span>
                <p className="text-white font-bold">+{strategy.avg_return}%</p>
              </div>
              <div className="text-center">
                <span className="text-gray-500">交易次数</span>
                <p className="text-white font-bold">{strategy.trade_count}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
