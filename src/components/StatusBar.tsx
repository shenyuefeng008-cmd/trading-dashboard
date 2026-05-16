"use client";

import { motion } from "framer-motion";
import { useDashboardData } from "@/lib/useDashboardData";

export default function StatusBar() {
  const { data, loading } = useDashboardData(30000);

  const sentiment = data?.sentiment;
  const indices = data?.indices || [];

  // 从指数数组中找到特定指数
  const getIndex = (code: string) => indices.find(i => i.code === code);

  const marketStats = {
    upDown: `${(sentiment?.up_count || 0).toLocaleString()}涨 / ${(sentiment?.down_count || 0).toLocaleString()}跌`,
    limitUp: sentiment?.limit_up || 0,
    limitDown: sentiment?.limit_down || 0,
    turnover: "8,234亿",
    north: "+52.3亿",
  };

  const indexList = [
    { name: "上证指数", code: "000001", ...getIndex("000001") },
    { name: "深证成指", code: "399001", ...getIndex("399001") },
    { name: "创业板指", code: "399006", ...getIndex("399006") },
    { name: "科创50", code: "000688", ...getIndex("000688") },
  ];

  if (loading) {
    return (
      <div className="fixed bottom-0 left-0 right-0 h-12 bg-[#0a0e1a] border-t border-gray-800 flex items-center justify-center ml-20 z-50">
        <span className="text-gray-500 text-xs">加载中...</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-0 left-0 right-0 h-12 bg-[#0a0e1a] border-t border-gray-800 flex items-center justify-between px-4 ml-20 z-50"
    >
      {/* Market Overview */}
      <div className="flex items-center gap-6 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-gray-500">市场概况:</span>
          <span className="text-green-400">{marketStats.upDown}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-gray-500">涨停:</span>
          <span className="text-green-400">{marketStats.limitUp}</span>
          <span className="text-gray-600 mx-1">|</span>
          <span className="text-gray-500">跌停:</span>
          <span className="text-red-400">{marketStats.limitDown}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">成交额:</span>
          <span className="text-white">{marketStats.turnover}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">北向:</span>
          <span className="text-red-400">{marketStats.north}</span>
        </div>
      </div>

      {/* Four Indices */}
      <div className="flex items-center gap-4">
        {indexList.map((index) => (
          <div key={index.code} className="flex items-center gap-2 text-xs">
            <span className="text-gray-400">{index.name}</span>
            <span className="text-white font-mono">{index.value?.toFixed(2) || '--'}</span>
            <span className={(index.change || 0) >= 0 ? "text-green-400" : "text-red-400"}>
              {(index.change || 0) >= 0 ? '+' : ''}{index.change?.toFixed(2) || '--'}%
            </span>
          </div>
        ))}
      </div>

      {/* Time */}
      <div className="text-xs text-gray-500">
        {new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}
      </div>
    </motion.div>
  );
}
