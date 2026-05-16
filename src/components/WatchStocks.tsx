"use client";

import { motion } from "framer-motion";
import { useDashboardData } from "@/lib/useDashboardData";

export default function WatchStocks() {
  const { data, loading } = useDashboardData(30000);
  const allStocks = data?.watchStocks || [];
  const watchStocks = allStocks.filter(s => s.type === 'watch');
  const avoidStocks = allStocks.filter(s => s.type === 'avoid');

  if (loading) {
    return (
      <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
        <h3 className="text-white font-semibold text-sm mb-3">关注/回避股票</h3>
        {[1,2,3,4].map(i => <div key={i} className="h-8 bg-gray-800/30 rounded animate-pulse mb-1" />)}
      </div>
    );
  }

  return (
    <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
      <h3 className="text-white font-semibold text-sm mb-3">关注/回避股票</h3>
      
      {/* Watch List */}
      <div className="mb-3">
        <h4 className="text-gray-500 text-xs mb-2 flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          关注股 ({watchStocks.length})
        </h4>
        <div className="space-y-1">
          {watchStocks.map((stock, index) => (
            <motion.div
              key={stock.code}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-2 bg-gray-800/30 rounded text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="text-white font-medium">{stock.name}</span>
                <span className="text-gray-600">{stock.code}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-400">{stock.reason}</span>
                <span className={`font-mono ${
                  stock.status.includes('涨停') || stock.status.startsWith('+') ? 'text-green-400' :
                  stock.status.startsWith('-') ? 'text-red-400' : 'text-gray-400'
                }`}>{stock.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Avoid List */}
      <div>
        <h4 className="text-gray-500 text-xs mb-2 flex items-center gap-1">
          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
          回避股 ({avoidStocks.length})
        </h4>
        <div className="space-y-1">
          {avoidStocks.map((stock, index) => (
            <motion.div
              key={stock.code}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-2 bg-red-500/5 border border-red-500/20 rounded text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="text-gray-300">{stock.name}</span>
                <span className="text-gray-600">{stock.code}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-red-400">{stock.reason}</span>
                <span className="text-red-500 font-mono">{stock.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
