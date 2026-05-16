import { NextResponse } from 'next/server';
import db, {
  insertSentiment,
  upsertIndex,
  upsertStrategy,
  insertSignal,
  clearAndInsertThreeTierPlan,
  upsertWatchStock,
  upsertSector,
  insertPosition,
} from '@/lib/db';

export async function POST() {
  try {
    // 清空旧数据
    db.exec('DELETE FROM sentiment; DELETE FROM signals; DELETE FROM three_tier_plan; DELETE FROM watch_stocks; DELETE FROM positions;');

    // ========== 5/15真实数据 ==========
    
    // 1. 情绪数据：1692涨/3404跌，冰点
    insertSentiment({
      up_count: 1692,
      down_count: 3404,
      limit_up: 73,
      limit_down: 45,
      broken_rate: 27.7,
      phase: '冰点',
      dimension: '1.0',
    });

    // 2. 四大指数
    upsertIndex({ code: '000001', name: '上证指数', value: 4135.39, change: -1.02 });
    upsertIndex({ code: '399001', name: '深证成指', value: 15561.37, change: -1.17 });
    upsertIndex({ code: '399006', name: '创业板指', value: 3929.06, change: -0.56 });
    upsertIndex({ code: '000688', name: '科创50', value: 987.65, change: 0.88 });

    // 3. 三维度策略
    upsertStrategy({
      code: '1.0',
      name: '情绪极值打板',
      status: '激活',
      signals: JSON.stringify([
        { time: '09:25', content: '蒙娜丽莎竞价爆量 一字板(4板→6板穿越)', type: 'success' },
        { time: '09:25', content: '利仁科技一字板(3板→5板穿越)', type: 'success' },
        { time: '10:00', content: '科士达B型成立(低开57.23→反弹59.08)', type: 'success' },
        { time: '11:00', content: '英维克A型初步成立(V反103.70)', type: 'info' },
        { time: '14:00', content: '🚨情绪急跌至1530涨！1.0主导确认', type: 'danger' },
      ]),
      candidates: JSON.stringify([
        { name: '英维克', code: '002837', pattern: 'A型分歧', position: '2成', status: '等双底' },
        { name: '科士达', code: '002518', pattern: 'B型分歧', position: '2成', status: '偏离大不追' },
        { name: '和远气体', code: '002971', pattern: '2板回调', position: '观察', status: '等均线' },
      ]),
      win_rate: 72,
      avg_return: 5.8,
      trade_count: 18,
    });

    upsertStrategy({
      code: '2.0',
      name: '板块轮动卡位',
      status: '休眠',
      signals: JSON.stringify([
        { time: '09:30', content: '化工链开盘强势(多氟多/滨化)', type: 'info' },
        { time: '13:30', content: '机器人午后异动(巨轮智能39亿)', type: 'info' },
        { time: '--', content: '冰点期2.0维度休眠，等880005>2500', type: 'warning' },
      ]),
      candidates: JSON.stringify([
        { name: '巨轮智能', code: '002031', pattern: '机器人卡位', position: '2成', status: '等回踩8.40' },
        { name: '多氟多', code: '002407', pattern: '化工链卡位', position: '2成', status: '等回踩33-35' },
        { name: '润泽科技', code: '300442', pattern: 'IDC卡位', position: '2成', status: '等回踩102' },
      ]),
      win_rate: 65,
      avg_return: 4.2,
      trade_count: 12,
    });

    upsertStrategy({
      code: '3.0',
      name: '容量趋势持股',
      status: '休眠(冰点熔断)',
      signals: JSON.stringify([
        { time: '10:30', content: '杰华特-6.90%止损！MA5破位', type: 'danger' },
        { time: '--', content: '冰点880005<2500，3.0强制休眠', type: 'warning' },
      ]),
      candidates: JSON.stringify([
        { name: '英维克', code: '002837', pattern: 'MA5回踩', position: '休眠', status: '等880005>2500' },
        { name: '科士达', code: '002518', pattern: 'MA10回踩', position: '休眠', status: '等880005>2500' },
      ]),
      win_rate: 55,
      avg_return: 5.6,
      trade_count: 8,
    });

    // 4. 实时信号
    const signals515 = [
      { time: '09:25', type: '买点', content: '蒙娜丽莎竞价爆量 一字板4→6板穿越', level: 'green', dimension: '1.0' },
      { time: '09:25', type: '买点', content: '利仁科技一字板3→5板穿越', level: 'green', dimension: '1.0' },
      { time: '09:30', type: '告警', content: '化工链开盘强势 多氟多/滨化股份涨停', level: 'yellow', dimension: '2.0' },
      { time: '10:00', type: '买点', content: '科士达B型成立(低开→反弹+2.43%)', level: 'green', dimension: '1.0' },
      { time: '10:30', type: '卖点', content: '杰华特-6.90%止损 MA5破位', level: 'red', dimension: '3.0' },
      { time: '11:00', type: '买点', content: '英维克A型初步成立 V反103.70', level: 'green', dimension: '1.0' },
      { time: '11:30', type: '告警', content: '盘中假修复 涨跌家数2853(高位)', level: 'yellow', dimension: '全局' },
      { time: '13:30', type: '告警', content: '机器人午后异动 巨轮智能39亿涨停', level: 'yellow', dimension: '2.0' },
      { time: '14:00', type: '卖点', content: '🚨情绪急跌至1530涨！1.0主导确认', level: 'red', dimension: '全局' },
      { time: '15:00', type: '告警', content: '收盘冰点确认 1692涨/3404跌 炸板率27.7%', level: 'yellow', dimension: '全局' },
    ];
    for (const s of signals515) {
      insertSignal(s);
    }

    // 5. 三档计划（5/15实际三档）
    clearAndInsertThreeTierPlan([
      { tier: '①首选', stock: '英维克', code: '002837', pattern: 'A型分歧低吸', trigger: '竞价高开→分时双底不破102', position: '2成', status: 'A型成立但买点未到' },
      { tier: '②次选', stock: '科士达', code: '002518', pattern: 'B型分歧低吸', trigger: '分时回踩MA10(55)企稳', position: '2成', status: 'B型成立但偏离+12%' },
      { tier: '③观察', stock: '和远气体', code: '002971', pattern: '2板回调均线', trigger: '回调均线企稳', position: '观察', status: '等确认' },
    ]);

    // 6. 关注/回避股票
    const watchList = [
      { name: '蒙娜丽莎', code: '002918', reason: '6板穿越', status: '涨停✅', type: 'watch' },
      { name: '利仁科技', code: '001259', reason: '5板穿越', status: '涨停✅', type: 'watch' },
      { name: '英维克', code: '002837', reason: 'A型分歧', status: '-1.67%', type: 'watch' },
      { name: '科士达', code: '002518', reason: 'B型分歧', status: '+0.42%', type: 'watch' },
      { name: '润泽科技', code: '300442', reason: 'IDC卡位', status: '+2.80%', type: 'watch' },
      { name: '巨轮智能', code: '002031', reason: '机器人', status: '涨停', type: 'watch' },
      { name: '多氟多', code: '002407', reason: '化工链龙头', status: '涨停56亿', type: 'watch' },
    ];
    const avoidList = [
      { name: '杰华特', code: '688141', reason: 'MA5破位止损', status: '-6.90%', type: 'avoid' },
      { name: '大唐发电', code: '601991', reason: '8板高位风险', status: '反包1板', type: 'avoid' },
      { name: '蔚蓝锂芯', code: '002245', reason: '昨日炸板弱', status: '-2.89%', type: 'avoid' },
    ];
    for (const s of [...watchList, ...avoidList]) {
      upsertWatchStock(s);
    }

    // 7. 板块热度（5/15真实数据）
    const sectors515 = [
      { name: '化工链', change: 4.5, amount: 100, rank: 1 },
      { name: '电力', change: 1.8, amount: 140, rank: 2 },
      { name: '通用设备', change: 1.5, amount: 70, rank: 3 },
      { name: '机器人', change: 2.3, amount: 55, rank: 4 },
      { name: '电机', change: 1.2, amount: 24, rank: 5 },
      { name: '电子化学', change: 0.9, amount: 27, rank: 6 },
      { name: '汽车零部件', change: 0.6, amount: 8, rank: 7 },
      { name: '家居', change: -0.3, amount: 12, rank: 8 },
      { name: '房地产', change: -1.2, amount: 2, rank: 9 },
      { name: '银行', change: -0.8, amount: 5, rank: 10 },
    ];
    for (const s of sectors515) {
      upsertSector(s);
    }

    // 8. 仓位管理
    insertPosition({
      total_percent: 30,
      cash: 70,
      strategy_positions: JSON.stringify([
        { dimension: '1.0', percent: 30, stocks: ['英维克(待确认)', '科士达(待确认)'] },
        { dimension: '2.0', percent: 0, stocks: [] },
        { dimension: '3.0', percent: 0, stocks: ['休眠'] },
      ]),
    });

    return NextResponse.json({ success: true, message: '5/15真实数据已注入' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
