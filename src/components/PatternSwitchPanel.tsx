"use client";

import { motion } from "framer-motion";
import { useDashboardData } from "@/lib/useDashboardData";

const switchRules = [
  { condition: "涨跌家数 < 1500", mode: "1.0 冰点打板", position: "≤5成", threshold: 1500, color: "border-blue-500 bg-blue-500/10" },
  { condition: "1500-2500", mode: "1.0 + 3.0辅助", position: "可满仓", threshold: 2500, color: "border-purple-500/30" },
  { condition: "2500-3500", mode: "2.0 + 1.0辅助", position: "5-7成", threshold: 3500, color: "border-purple-500/30" },
  { condition: "> 3500", mode: "辅助/空仓", position: "1-2成", threshold: 9999, color: "border-purple-500/30" },
];

export default function PatternSwitchPanel() {
  const { data, loading } = useDashboardData(30000);
  const upCount = data?.sentiment?.up_count || 0;

  // 根据涨跌家数判定当前激活的规则
  const activeIndex = upCount < 1500 ? 0 : upCount < 2500 ? 1 : upCount < 3500 ? 2 : 3;

  if (loading) {
    return (
      <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
        <h3 className="text-white font-semibold text-sm mb-3">模式切换规则</h3>
        {[1,2,3,4].map(i => <div key={i} className="h-10 bg-gray-800/30 rounded animate-pulse mb-2" />)}
      </div>
    );
  }

  return (
    <div className="bg-[#0f1629] rounded-xl p-4 border border-gray-800">
      <h3 className="text-white font-semibold text-sm mb-3">模式切换规则</h3>
      <div className="space-y-2">
        {switchRules.map((rule, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-2 rounded-lg border ${rule.color} ${isActive ? "shadow-lg shadow-blue-500/20" : ""}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isActive && <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />}
                  <span className="text-gray-300 text-xs font-mono">{rule.condition}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white text-xs">{rule.mode}</span>
                  <span className="text-gray-500 text-xs">|</span>
                  <span className="text-yellow-400 text-xs">{rule.position}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-3 p-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
        <p className="text-yellow-400 text-xs">
          ⚠️ 当前涨跌家数{upCount}，{upCount < 1500 ? "冰点环境，等共振买点" : upCount < 2500 ? "冰点延伸，1.0为主" : "情绪升温中"}
        </p>
      </div>
    </div>
  );
}
