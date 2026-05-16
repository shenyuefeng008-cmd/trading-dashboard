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

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0e1a]">
      <div className="flex flex-1">
        <Sidebar />
        <main className="ml-20 flex-1 p-4 pb-16">
          {/* Top status cards - 4 in a row */}
          <TopStatusCards />
          
          {/* Second row: Sentiment + Trend + Pattern Switch */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            <SentimentGauge />
            <UpDownTrendChart />
            <PatternSwitchPanel />
            <SignalFeed />
          </div>
          
          {/* Third row: Three Strategy Engine Cards */}
          <StrategyEngineCards />
          
          {/* Bottom row: Position Pie + Three Tier Plan + Watch Stocks */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <PositionPieChart />
            <TodayThreeTierPlan />
            <WatchStocks />
          </div>
        </main>
      </div>
      <StatusBar />
    </div>
  );
}
