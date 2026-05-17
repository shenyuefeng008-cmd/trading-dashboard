"use client";
import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "仪表盘",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z"
      />
    ),
  },
  {
    label: "行情",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
      />
    ),
  },
  {
    label: "策略",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m6 0V9a2 2 0 012-2h2a2 2 0 012 2v10m6 0v-4a2 2 0 00-2-2h-2a2 2 0 00-2 2v4"
      />
    ),
  },
  {
    label: "资讯",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
      />
    ),
  },
  {
    label: "复盘",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    label: "设置",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c-.94 1.543.826 3.31 2.37 2.37.996.608 2.296.07 2.573-1.066z"
      />
    ),
  },
  {
    label: "帮助",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
];

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-20 flex-col items-center py-4 gap-2 bg-[#060a14] border-r border-[rgba(59,130,246,0.1)] z-50">
      {/* Lobster Logo */}
      <div className="mb-6">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle
            cx="16"
            cy="16"
            r="14"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path
            d="M16 8c-2 0-4 2-4 5s2 5 4 5 4-2 4-5-2-5-4-5z"
            fill="#ef4444"
            opacity="0.8"
          />
          <path
            d="M12 13c-3-1-6 1-7 3"
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M20 13c3-1 6 1 7 3"
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M16 18v8"
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M14 26l2-2 2 2"
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {navItems.map((item) => (
        <button
          key={item.label}
          className={cn(
            "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
            item.label === activeTab
              ? "bg-[rgba(59,130,246,0.15)] text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.2)]"
              : "text-slate-500 hover:text-slate-300 hover:bg-[rgba(59,130,246,0.05)]"
          )}
          onClick={() => onTabChange(item.label)}
          title={item.label}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {item.icon}
          </svg>
        </button>
      ))}
    </aside>
  );
}
