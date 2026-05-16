"use client";

import { motion } from "framer-motion";
import { useDashboardData } from "@/lib/useDashboardData";

export default function TopStatusCards() {
  const { data, loading } = useDashboardData(30000);

  if (loading || !data?.sentiment) {
    return (
      <div className="grid grid-cols-4 gap-4 mb-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-800/30 border border-gray-700 rounded-xl p-4 animate-pulse h-28" />
        ))}
      </div>
    );
  }

  const s = data.sentiment;
  const phaseColors: Record<string, string> = {
    '冰点': 'from-blue-500 to-cyan-500',
    '修复': 'from-green-500 to-emerald-500',
    '升温': 'from-orange-500 to-yellow-500',
    '高潮': 'from-red-500 to-pink-500',
  };

  const statusData = [
    {
      title: "情绪周期",
      value: s.phase,
      subValue: `涨跌家数: ${s.up_count.toLocaleString()}/${s.down_count.toLocaleString()}`,
      icon: s.phase === '冰点' ? '❄️' : s.phase === '修复' ? '🔄' : s.phase === '升温' ? '🔥' : '🚀',
      color: phaseColors[s.phase] || 'from-gray-500 to-gray-400',
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
    },
    {
      title: "主导模式",
      value: `${s.dimension} ${s.dimension === '1.0' ? '冰点打板' : s.dimension === '2.0' ? '板块轮动' : '容量趋势'}`,
      subValue: `涨停${s.limit_up}/跌停${s.limit_down}`,
      icon: "🎯",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
    },
    {
      title: "仓位建议",
      value: s.up_count < 1500 ? "3成" : s.up_count < 2500 ? "5成" : s.up_count < 3500 ? "7成" : "2成",
      subValue: `总上限: ${s.up_count < 1500 ? '5成' : s.up_count < 2500 ? '满仓' : s.up_count < 3500 ? '7成' : '2成'}`,
      icon: "📊",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
    },
    {
      title: "风险等级",
      value: s.broken_rate < 20 ? "低风险" : s.broken_rate < 35 ? "中风险" : "高风险",
      subValue: `炸板率: ${s.broken_rate.toFixed(1)}% | 涨停${s.limit_up}`,
      icon: s.broken_rate < 20 ? '🛡️' : s.broken_rate < 35 ? '⚠️' : '🚨',
      color: s.broken_rate < 20 ? "from-green-500 to-emerald-500" : s.broken_rate < 35 ? "from-orange-500 to-yellow-500" : "from-red-500 to-pink-500",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-4">
      {statusData.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`${item.bgColor} ${item.borderColor} border rounded-xl p-4 backdrop-blur-sm`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">{item.title}</p>
              <h3 className="text-2xl font-bold text-white">{item.value}</h3>
              <p className="text-gray-500 text-xs mt-1">{item.subValue}</p>
            </div>
            <div className={`text-4xl bg-gradient-to-br ${item.color} bg-clip-text`}>
              {item.icon}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
