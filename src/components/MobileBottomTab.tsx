"use client";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "dashboard",
    label: "仪表盘",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />,
  },
  {
    id: "strategy",
    label: "策略",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m6 0V9a2 2 0 012-2h2a2 2 0 012 2v10m6 0v-4a2 2 0 00-2-2h-2a2 2 0 00-2 2v4" />,
  },
  {
    id: "position",
    label: "持仓",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h6M9 17h6m-6-7h6m-6 4h6M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />,
  },
  {
    id: "watch",
    label: "关注",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.542 7c1.274 4.057 1.274 7.943 0 12-1.274 4.057-5.064 7-9.542 7S3.732 20.057 2.458 16 1.184 8.057 2.458 12z" />,
  },
];

export default function MobileBottomTab({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-14 bg-[#060a14]/95 backdrop-blur-md border-t border-[rgba(59,130,246,0.15)] flex items-center justify-around z-50 safe-area-bottom">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-lg transition-all min-w-[44px] min-h-[44px] touch-manipulation",
              isActive ? "text-blue-400" : "text-slate-500 active:text-slate-300"
            )}
          >
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isActive ? 2 : 1.5}>
              {tab.icon}
            </svg>
            <span className="text-[10px] leading-none">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
