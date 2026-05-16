"use client";

import { useState, useEffect } from "react";

export interface Sentiment {
  id: number;
  timestamp: string;
  up_count: number;
  down_count: number;
  limit_up: number;
  limit_down: number;
  broken_rate: number;
  phase: string;
  dimension: string;
}

export interface IndexData {
  id: number;
  timestamp: string;
  code: string;
  name: string;
  value: number;
  change: number;
}

export interface StrategyData {
  id: number;
  updated_at: string;
  code: string;
  name: string;
  status: string;
  signals: string; // JSON
  candidates: string; // JSON
  win_rate: number;
  avg_return: number;
  trade_count: number;
}

export interface SignalData {
  id: number;
  timestamp: string;
  time: string;
  type: string;
  content: string;
  level: string;
  dimension: string | null;
}

export interface ThreeTierPlan {
  id: number;
  tier: string;
  stock: string;
  code: string;
  pattern: string;
  trigger: string;
  position: string;
  status: string;
}

export interface WatchStock {
  id: number;
  name: string;
  code: string;
  reason: string;
  status: string;
  type: string; // watch | avoid
}

export interface SectorData {
  id: number;
  name: string;
  change: number;
  amount: number;
  rank: number;
}

export interface PositionData {
  id: number;
  total_percent: number;
  cash: number;
  strategy_positions: string; // JSON
}

export interface DashboardData {
  sentiment: Sentiment | null;
  indices: IndexData[];
  strategies: StrategyData[];
  signals: SignalData[];
  threeTierPlan: ThreeTierPlan[];
  watchStocks: WatchStock[];
  sectors: SectorData[];
  position: PositionData | null;
}

export function useDashboardData(refreshInterval = 30000) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      try {
        const res = await fetch("/api/dashboard");
        if (!res.ok) throw new Error("API error");
        const json = await res.json();
        if (mounted && json.success) {
          setData(json.data);
          setLoading(false);
        }
      } catch (e) {
        console.error("Dashboard fetch error:", e);
        if (mounted) setLoading(false);
      }
    }

    fetchData();
    const interval = setInterval(fetchData, refreshInterval);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [refreshInterval]);

  return { data, loading };
}

// 安全解析JSON字符串
export function safeParseJSON<T>(str: string | null | undefined, fallback: T): T {
  if (!str) return fallback;
  try {
    return JSON.parse(str) as T;
  } catch {
    return fallback;
  }
}
