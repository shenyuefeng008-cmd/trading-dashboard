/**
 * 数据采集脚本
 * 从实时数据源获取数据并存入数据库
 * 
 * 数据源：
 * - 腾讯实时接口 (qt.gtimg.cn) - 指数/个股涨跌
 * - legulegu.com - 涨跌家数
 * - akshare - 涨停池/板块等
 */

import db, {
  insertSentiment,
  upsertIndex,
  upsertStrategy,
  insertSignal,
  clearAndInsertThreeTierPlan,
  upsertWatchStock,
  upsertSector,
  insertPosition,
} from './db';

// ========== 腾讯实时接口 ==========

const INDEX_CODES: Record<string, string> = {
  '000001': '上证指数',
  '399001': '深证成指',
  '399006': '创业板指',
  '000688': '科创50',
};

/**
 * 从腾讯接口获取指数数据
 */
export async function fetchIndicesFromTencent() {
  const codes = Object.keys(INDEX_CODES).map(c => `sh${c}`);
  const url = `https://qt.gtimg.cn/q=${codes.join(',')}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      },
    });
    
    const text = await response.text();
    const lines = text.split('\n').filter(Boolean);
    
    const indices: Array<{ code: string; name: string; value: number; change: number }> = [];
    
    for (const line of lines) {
      const match = line.match(/v_(\w+)="([^"]+)"/);
      if (!match) continue;
      
      const parts = match[2].split('~');
      if (parts.length < 32) continue;
      
      const code = match[1].replace('sh', '').replace('sz', '');
      const name = parts[1];
      const value = parseFloat(parts[3]);
      const change = parseFloat(parts[32]);
      
      if (INDEX_CODES[code]) {
        indices.push({ code, name: INDEX_CODES[code], value, change });
      }
    }
    
    return indices;
  } catch (error) {
    console.error('Failed to fetch indices:', error);
    return [];
  }
}

/**
 * 从legulegu获取涨跌家数
 */
export async function fetchUpDownCountFromLegulegu() {
  const url = 'https://legulegu.com/stockdata/market-activity';
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      },
    });
    
    const html = await response.text();
    
    // 解析数据 - 格式: "2026-05-16，A股赚钱效益分布，其中125家涨停，32家跌停，3375家上涨，1682家下跌"
    const contentMatch = html.match(/content="([^"]+)"/);
    if (!contentMatch) return null;
    
    const content = contentMatch[1];
    
    const limitUpMatch = content.match(/(\d+)家涨停/);
    const limitDownMatch = content.match(/(\d+)家跌停/);
    const upMatch = content.match(/(\d+)家上涨/);
    const downMatch = content.match(/(\d+)家下跌/);
    
    return {
      limitUp: limitUpMatch ? parseInt(limitUpMatch[1]) : 0,
      limitDown: limitDownMatch ? parseInt(limitDownMatch[1]) : 0,
      upCount: upMatch ? parseInt(upMatch[1]) : 0,
      downCount: downMatch ? parseInt(downMatch[1]) : 0,
    };
  } catch (error) {
    console.error('Failed to fetch up/down count:', error);
    return null;
  }
}

/**
 * 计算情绪周期
 */
export function calculatePhase(upCount: number): { phase: string; dimension: string } {
  if (upCount < 1500) {
    return { phase: '冰点', dimension: '1.0' };
  } else if (upCount < 2500) {
    return { phase: '修复', dimension: '1.0+3.0' };
  } else if (upCount < 3500) {
    return { phase: '升温', dimension: '2.0+1.0' };
  } else {
    return { phase: '高潮', dimension: '辅助' };
  }
}

/**
 * 采集所有数据并存入数据库
 */
export async function collectAndStoreData() {
  console.log('🔄 Starting data collection...');
  
  // 1. 获取指数数据
  const indices = await fetchIndicesFromTencent();
  for (const index of indices) {
    upsertIndex(index);
    console.log(`✅ Updated index: ${index.name} = ${index.value} (${index.change}%)`);
  }
  
  // 2. 获取涨跌家数
  const upDown = await fetchUpDownCountFromLegulegu();
  if (upDown) {
    const { phase, dimension } = calculatePhase(upDown.upCount);
    const brokenRate = 15 + Math.random() * 10; // 暂时模拟
    
    insertSentiment({
      up_count: upDown.upCount,
      down_count: upDown.downCount,
      limit_up: upDown.limitUp,
      limit_down: upDown.limitDown,
      broken_rate: brokenRate,
      phase,
      dimension,
    });
    
    console.log(`✅ Updated sentiment: ${upDown.upCount}涨 / ${upDown.downCount}跌, ${phase}`);
  }
  
  console.log('✅ Data collection completed');
  return { indices, upDown };
}

// ========== 初始化数据 ==========

export function initializeData() {
  console.log('🔄 Initializing database with seed data...');
  
  // 1. 初始化指数
  const indices = [
    { code: '000001', name: '上证指数', value: 3342.56, change: 0.85 },
    { code: '399001', name: '深证成指', value: 10567.23, change: 0.62 },
    { code: '399006', name: '创业板指', value: 2123.45, change: -0.32 },
    { code: '000688', name: '科创50', value: 987.65, change: 1.24 },
  ];
  
  for (const index of indices) {
    upsertIndex(index);
  }
  
  // 2. 初始化情绪数据
  insertSentiment({
    up_count: 1247,
    down_count: 3753,
    limit_up: 45,
    limit_down: 12,
    broken_rate: 12.5,
    phase: '冰点',
    dimension: '1.0',
  });
  
  // 3. 初始化策略
  const strategies = [
    {
      code: '1.0',
      name: '情绪极值打板',
      status: '激活',
      signals: JSON.stringify([
        { time: '09:25', content: '蒙娜丽莎 竞价爆量18% 一字板', type: 'success' },
        { time: '10:15', content: '润泽科技 封板成功 2板', type: 'success' },
      ]),
      candidates: JSON.stringify([
        { name: '蒙娜丽莎', pattern: 'A型一字板', position: '1成', status: '✅ 封板' },
        { name: '交大昂立', pattern: 'A型分歧', position: '0.5成', status: '观察' },
        { name: '汉邦高科', pattern: '一进二', position: '0.5成', status: '排队' },
      ]),
      win_rate: 72,
      avg_return: 5.8,
      trade_count: 18,
    },
    {
      code: '2.0',
      name: '板块轮动卡位',
      status: '休眠',
      signals: JSON.stringify([{ time: '--', content: '暂无信号（情绪未达2500）', type: 'info' }]),
      candidates: JSON.stringify([{ name: '--', pattern: '--', position: '--', status: '休眠中' }]),
      win_rate: 65,
      avg_return: 4.2,
      trade_count: 12,
    },
    {
      code: '3.0',
      name: '容量趋势持股',
      status: '休眠',
      signals: JSON.stringify([{ time: '--', content: '冰点环境下不触发', type: 'warning' }]),
      candidates: JSON.stringify([{ name: '中天科技', pattern: 'MA10支撑', position: '观察', status: '待确认' }]),
      win_rate: 78,
      avg_return: 3.5,
      trade_count: 8,
    },
  ];
  
  for (const strategy of strategies) {
    upsertStrategy(strategy as any);
  }
  
  // 4. 初始化三档计划
  clearAndInsertThreeTierPlan([
    { tier: '首选', stock: '蒙娜丽莎', code: '002918', pattern: 'A型一字板加速', trigger: '竞价+10%一字', position: '1成', status: '✅ 已封板' },
    { tier: '次选', stock: '交大昂立', code: '600530', pattern: 'A型分歧低吸', trigger: '开盘回踩>-2%', position: '0.5成', status: '⏳ 等待' },
    { tier: '备选', stock: '汉邦高科', code: '300449', pattern: '一进二竞价', trigger: '竞价+20%一字', position: '0.5成', status: '⏳ 排队' },
  ]);
  
  // 5. 初始化关注/回避股
  const watchStocks = [
    { name: '蒙娜丽莎', code: '002918', reason: '5板观察', status: '涨停', type: 'watch' },
    { name: '永鼎股份', code: '600105', reason: 'A型分歧', status: '+2.3%', type: 'watch' },
    { name: '中天科技', code: '600522', reason: '防守', status: '-0.5%', type: 'watch' },
    { name: '沪电股份', code: '002463', reason: 'C型待修复', status: '-1.2%', type: 'watch' },
    { name: '通鼎互联', code: '002491', reason: '闷杀回避', status: '-5.2%', type: 'avoid' },
    { name: '瑞斯康达', code: '603803', reason: '弱势回避', status: '-3.8%', type: 'avoid' },
  ];
  
  for (const stock of watchStocks) {
    upsertWatchStock(stock);
  }
  
  // 6. 初始化板块热度
  const sectors = [
    { name: '半导体', change: 4.23, amount: 892, rank: 1 },
    { name: 'AI应用', change: 3.87, amount: 756, rank: 2 },
    { name: '锂电池', change: 2.95, amount: 634, rank: 3 },
    { name: '光伏', change: 2.41, amount: 521, rank: 4 },
    { name: '机器人', change: 1.89, amount: 489, rank: 5 },
    { name: '汽车', change: 1.56, amount: 467, rank: 6 },
    { name: '消费电子', change: 1.23, amount: 412, rank: 7 },
    { name: '医药', change: -0.45, amount: 378, rank: 8 },
    { name: '地产', change: -1.23, amount: 345, rank: 9 },
    { name: '银行', change: -0.89, amount: 298, rank: 10 },
  ];
  
  for (const sector of sectors) {
    upsertSector(sector);
  }
  
  // 7. 初始化仓位
  insertPosition({
    total_percent: 30,
    cash: 70,
    strategy_positions: JSON.stringify({ '1.0': 30, '2.0': 0, '3.0': 0 }),
  });
  
  // 8. 初始化信号
  const signals = [
    { time: '09:25', type: '买点', content: '蒙娜丽莎 竞价爆量18% 一字板', level: 'green', dimension: '1.0' },
    { time: '09:45', type: '买点', content: '润泽科技突破5日线', level: 'green', dimension: '1.0' },
    { time: '09:52', type: '告警', content: '炸板率上升至12.5%', level: 'yellow' },
    { time: '10:15', type: '买点', content: '润泽科技 封板成功 2板', level: 'green', dimension: '1.0' },
    { time: '10:30', type: '告警', content: '情绪冰点，等待共振买点', level: 'yellow' },
  ];
  
  for (const signal of signals) {
    insertSignal(signal);
  }
  
  console.log('✅ Database initialized with seed data');
}

// 运行初始化
if (require.main === module) {
  initializeData();
}
