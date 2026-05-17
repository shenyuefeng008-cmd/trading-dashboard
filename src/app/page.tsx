"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import TopStatusCards from "@/components/TopStatusCards";
import SentimentGauge from "@/components/SentimentGauge";
import UpDownTrendChart from "@/components/UpDownTrendChart";
import PatternSwitchPanel from "@/components/PatternSwitchPanel";
import StrategyEngineCards from "@/components/StrategyEngineCards";
import PositionPieChart from "@/components/PositionPieChart";
import TodayThreeTierPlan from "@/components/TodayThreeTierPlan";
import WatchStocks from "@/components/WatchStocks";
import StatusBar from "@/components/StatusBar";
import SignalFeed from "@/components/SignalFeed";
import MobileHeader from "@/components/MobileHeader";
import MobileBottomTab from "@/components/MobileBottomTab";

export default function Home() {
  const [activeTab, setActiveTab] = useState("仪表盘");

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0e1a]">
      {/* Mobile header - hidden on desktop */}
      <MobileHeader />

      <div className="flex flex-1">
        {/* Desktop sidebar - hidden on mobile via CSS */}
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main content - responsive padding/margin */}
        <main className="flex-1 p-3 pb-20 lg:p-4 lg:pb-16 lg:ml-20 pt-14 lg:pt-4">
          {activeTab === "仪表盘" && (
            <>
              {/* Top status cards - 2 col mobile, 4 col desktop */}
              <TopStatusCards />

              {/* Second row: Sentiment + Trend + Pattern + Signal - 1 col mobile → 4 col desktop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-4 mb-3 lg:mb-4">
                <SentimentGauge />
                <UpDownTrendChart />
                <PatternSwitchPanel />
                <SignalFeed />
              </div>

              {/* Third row: Three Strategy Engine Cards - 1 col mobile → 3 col desktop */}
              <StrategyEngineCards />

              {/* Bottom row: Position + Plan + Watch - 1 col → 3 col desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4 mb-3 lg:mb-4">
                <PositionPieChart />
                <TodayThreeTierPlan />
                <WatchStocks />
              </div>
            </>
          )}

          {activeTab === "行情" && (
            <div className="flex items-center justify-center h-64 text-slate-400">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4 text-slate-300">行情页面</h2>
                <p className="text-slate-500">实时行情数据 · 开发中</p>
              </div>
            </div>
          )}

          {activeTab === "策略" && (
            <div className="flex items-center justify-center h-64 text-slate-400">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4 text-slate-300">策略页面</h2>
                <p className="text-slate-500">策略详情 · 开发中</p>
              </div>
            </div>
          )}

          {activeTab === "资讯" && (
            <div className="flex items-center justify-center h-64 text-slate-400">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4 text-slate-300">资讯页面</h2>
                <p className="text-slate-500">财经资讯 · 开发中</p>
              </div>
            </div>
          )}

          {activeTab === "复盘" && (
            <div className="flex items-center justify-center h-64 text-slate-400">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4 text-slate-300">复盘页面</h2>
                <p className="text-slate-500">每日复盘 · 开发中</p>
              </div>
            </div>
          )}

          {activeTab === "设置" && (
            <div className="flex items-center justify-center h-64 text-slate-400">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4 text-slate-300">设置页面</h2>
                <p className="text-slate-500">系统设置 · 开发中</p>
              </div>
            </div>
          )}

          {activeTab === "帮助" && (
            <div className="flex items-center justify-center h-64 text-slate-400">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4 text-slate-300">帮助页面</h2>
                <p className="text-slate-500">使用帮助 · 开发中</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Desktop status bar - only visible on desktop */}
      <div className="hidden lg:block">
        <StatusBar />
      </div>

      {/* Mobile bottom tab - visible only on mobile */}
      <MobileBottomTab activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
