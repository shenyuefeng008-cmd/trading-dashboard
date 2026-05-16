"use client";

import { motion } from "framer-motion";
import { useDashboardData } from "@/lib/useDashboardData";

export default function TodayThreeTierPlan() {
  const { data, loading } = useDashboardData(30000);
  const plans = data?.threeTierPlan || [];

  const tierColors: Record<string, { border: string; bg: string; text: string }> = {
    "①首选": { border: "border-green-500", bg: "bg-green-500/5", text: "text-green-400" },
    "②次选": { border: "border-yellow-500", bg: "bg-yellow-500/5", text: "text-yellow-400" },
    "③观察": { border: "border-blue-500", bg: "bg-blue-500/5", text: "text-blue-400" },
    "首选": { border: "border-green-500", bg: "bg-green-500/5", text: "text-green-400" },
    "次选": { border: "border-yellow-500", bg: "bg-yellow-500/5", text: "text-yellow-400" },
    "备选": { border: "border-blue-500", bg: "bg-blue-500/5", text: "text-blue-400" },
  };

  if (loading || plans.length === 0) {
    return (
      <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
        <h3 className="text-white font-semibold text-sm mb-3">今日三档计划</h3>
        {[1,2,3].map(i => <div key={i} className="h-16 bg-gray-800/30 rounded animate-pulse mb-2" />)}
      </div>
    );
  }

  return (
    <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
      <h3 className="text-white font-semibold text-sm mb-3">今日三档计划</h3>
      <div className="space-y-2">
        {plans.map((plan, index) => {
          const colors = tierColors[plan.tier] || tierColors["③观察"]!;
          return (
            <motion.div
              key={plan.id || index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg border ${colors.border} ${colors.bg}`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${colors.text}`}>{plan.tier}</span>
                  <span className="text-white font-medium">{plan.stock}</span>
                  <span className="text-gray-500 text-xs">{plan.code}</span>
                </div>
                <span className="text-xs text-gray-400">{plan.status}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span>{plan.pattern}</span>
                <span className="text-gray-600">|</span>
                <span>触发: {plan.trigger}</span>
                <span className="text-gray-600">|</span>
                <span className="text-yellow-400">{plan.position}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-3 p-2 bg-gray-800/50 rounded text-xs">
        <span className="text-gray-500">总计划仓位: </span>
        <span className="text-yellow-400 font-bold">{data?.position?.total_percent || 0}成</span>
        <span className="text-gray-600 ml-2">| 冰点期严格控制仓位</span>
      </div>
    </div>
  );
}
