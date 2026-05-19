"use client";
import { useState } from "react";
import { useDashboardData } from "@/lib/useDashboardData";

const menuItems = [
  { label: "仪表盘", icon: "📊" },
  { label: "行情", icon: "📈" },
  { label: "策略", icon: "🎯" },
  { label: "资讯", icon: "📰" },
  { label: "复盘", icon: "⏱️" },
  { label: "设置", icon: "⚙️" },
];

export default function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data } = useDashboardData(60000);
  const sentiment = data?.sentiment;

  const phaseEmoji: Record<string, string> = { "冰点": "❄️", "修复": "🔄", "升温": "🔥", "高潮": "🚀" };

  return (
    <>
      <header className="lg:hidden fixed top-0 left-0 right-0 h-12 bg-[#060a14]/95 backdrop-blur-md border-b border-[rgba(59,130,246,0.15)] flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.6"/>
            <path d="M16 8c-2 0-4 2-4 5s2 5 4 5 4-2 4-5-2-5-4-5z" fill="#ef4444" opacity="0.8"/>
            <path d="M12 13c-3-1-6 1-7 3" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M20 13c3-1 6 1 7 3" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="text-sm font-bold text-white tracking-wide">A股情绪驾驶舱</span>
        </div>
        <div className="flex items-center gap-3">
          {sentiment && (
            <span className="text-xs text-slate-400">
              {phaseEmoji[sentiment.phase] || "📊"} {sentiment.up_count}
            </span>
          )}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors min-w-[32px] min-h-[32px] touch-manipulation"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="lg:hidden fixed top-12 left-0 right-0 bg-[#0f1629]/95 backdrop-blur-md border-b border-[rgba(59,130,246,0.15)] z-40 shadow-xl safe-area-top">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setMenuOpen(false)}
              className="w-full flex items-center gap-3 px-6 py-3 text-sm text-slate-300 hover:bg-white/[0.03] border-b border-white/[0.03] min-h-[44px] touch-manipulation"
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
