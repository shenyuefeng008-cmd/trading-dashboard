export const sentimentData = {
  value: 2100,
  phase: "修复" as const,
  upCount: 2100,
  downCount: 1200,
  limitUp: 89,
  limitDown: 12,
  brokenRate: 18,
};

export const indices = [
  { name: "上证", value: 3256.78, change: 1.23 },
  { name: "深证", value: 10892.45, change: 1.56 },
  { name: "创业板", value: 2189.34, change: 2.01 },
];

export const strategies = [
  { id: "1.0", name: "打板策略", desc: "冰点一进二模式", status: "活跃" as const, confidence: 72, color: "red" },
  { id: "2.0", name: "板块轮动", desc: "资金流向跟踪", status: "活跃" as const, confidence: 58, color: "blue" },
  { id: "3.0", name: "容量趋势", desc: "中大票波段", status: "休眠" as const, confidence: 34, color: "green" },
];

export const marketTrend = Array.from({ length: 30 }, (_, i) => ({
  date: `04/${(17 + i) % 30 + 1}`,
  up: Math.floor(800 + Math.random() * 3000),
  down: Math.floor(500 + Math.random() * 2500),
}));

export const signals = [
  { time: "09:45", type: "买点", content: "润泽科技突破5日线", level: "green" },
  { time: "09:52", type: "告警", content: "炸板率上升至18%", level: "yellow" },
  { time: "10:15", type: "买点", content: "科士达分时均线金叉", level: "green" },
  { time: "10:30", type: "卖点", content: "中天科技止盈信号", level: "red" },
  { time: "10:45", type: "告警", content: "创业板指偏离5日线", level: "yellow" },
  { time: "11:00", type: "买点", content: "AI板块资金净流入+2.3亿", level: "green" },
  { time: "11:15", type: "告警", content: "情绪值接近3500警戒线", level: "yellow" },
  { time: "13:05", type: "买点", content: "锂电池板块异动", level: "green" },
  { time: "13:30", type: "卖点", content: "涨停封单减少", level: "red" },
  { time: "14:00", type: "告警", content: "北向资金由流入转流出", level: "yellow" },
];

export const aiAlerts = [
  { type: "维度切换", content: "建议从1.0切换至2.0板块轮动策略", time: "10:30", icon: "🔄" },
  { type: "异常检测", content: "涨停股集中度过高(半导体65%)", time: "11:15", icon: "⚠️" },
  { type: "模式建议", content: "当前符合\"冰点修复→普涨\"路径", time: "13:00", icon: "💡" },
  { type: "异常检测", content: "跌停数异常减少，注意诱多风险", time: "14:20", icon: "⚠️" },
  { type: "模式建议", content: "建议仓位维持45%，不追高", time: "14:45", icon: "💡" },
];

export const positions = {
  totalPercent: 45,
  cash: 55,
  stocks: [
    { name: "润泽科技", code: "300442", percent: 20, pnl: +5.32 },
    { name: "科士达", code: "002518", percent: 15, pnl: +2.18 },
    { name: "中天科技", code: "600522", percent: 10, pnl: -1.05 },
  ],
};

export const sectors = [
  { name: "半导体", change: 4.23, amount: 892 },
  { name: "AI应用", change: 3.87, amount: 756 },
  { name: "锂电池", change: 2.95, amount: 634 },
  { name: "光伏", change: 2.41, amount: 521 },
  { name: "机器人", change: 1.89, amount: 489 },
  { name: "汽车", change: 1.56, amount: 467 },
  { name: "消费电子", change: 1.23, amount: 412 },
  { name: "医药", change: -0.45, amount: 378 },
  { name: "地产", change: -1.23, amount: 345 },
  { name: "银行", change: -0.89, amount: 298 },
];

export const candidates = [
  { name: "寒武纪", code: "688256", dim: "1.0", signal: "二板确认", confidence: 85, advice: "关注" },
  { name: "宁德时代", code: "300750", dim: "3.0", signal: "趋势回踩", confidence: 72, advice: "低吸" },
  { name: "中芯国际", code: "688981", dim: "2.0", signal: "板块领涨", confidence: 68, advice: "观察" },
  { name: "拓普集团", code: "601689", dim: "2.0", signal: "资金流入", confidence: 61, advice: "观察" },
  { name: "阳光电源", code: "300274", dim: "3.0", signal: "均线多头", confidence: 55, advice: "等待" },
];
