-- A股情绪交易驾驶舱 - Supabase数据库Schema
-- 执行方式: Supabase Dashboard → SQL Editor → 运行

-- 1. 情绪数据表
CREATE TABLE IF NOT EXISTS sentiment (
  id BIGSERIAL PRIMARY KEY,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  up_count INTEGER NOT NULL,
  down_count INTEGER NOT NULL,
  limit_up INTEGER NOT NULL,
  limit_down INTEGER NOT NULL,
  broken_rate REAL NOT NULL,
  phase TEXT NOT NULL CHECK (phase IN ('冰点', '修复', '升温', '高潮')),
  dimension TEXT NOT NULL
);

-- 2. 指数数据表
CREATE TABLE IF NOT EXISTS indices (
  id BIGSERIAL PRIMARY KEY,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  value REAL NOT NULL,
  change REAL NOT NULL
);

-- 3. 策略状态表
CREATE TABLE IF NOT EXISTS strategies (
  id BIGSERIAL PRIMARY KEY,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  status TEXT NOT NULL,
  signals TEXT,
  candidates TEXT,
  win_rate REAL DEFAULT 0,
  avg_return REAL DEFAULT 0,
  trade_count INTEGER DEFAULT 0
);

-- 4. 实时信号表
CREATE TABLE IF NOT EXISTS signals (
  id BIGSERIAL PRIMARY KEY,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  time TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('买点', '卖点', '告警')),
  content TEXT NOT NULL,
  level TEXT NOT NULL,
  dimension TEXT
);

-- 5. 三档计划表
CREATE TABLE IF NOT EXISTS three_tier_plan (
  id BIGSERIAL PRIMARY KEY,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  tier TEXT NOT NULL,
  stock TEXT NOT NULL,
  code TEXT NOT NULL,
  pattern TEXT NOT NULL,
  trigger TEXT NOT NULL,
  position TEXT NOT NULL,
  status TEXT NOT NULL
);

-- 6. 关注/回避股表
CREATE TABLE IF NOT EXISTS watch_stocks (
  id BIGSERIAL PRIMARY KEY,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  reason TEXT NOT NULL,
  status TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('watch', 'avoid')),
  UNIQUE(code, type)
);

-- 7. 板块热度表
CREATE TABLE IF NOT EXISTS sectors (
  id BIGSERIAL PRIMARY KEY,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  name TEXT UNIQUE NOT NULL,
  change REAL NOT NULL,
  amount REAL NOT NULL,
  rank INTEGER NOT NULL
);

-- 8. 仓位管理表
CREATE TABLE IF NOT EXISTS positions (
  id BIGSERIAL PRIMARY KEY,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  total_percent REAL NOT NULL,
  cash REAL NOT NULL,
  strategy_positions TEXT
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_sentiment_ts ON sentiment(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_indices_ts ON indices(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_signals_ts ON signals(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_sectors_ts ON sectors(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_watch_stocks_type ON watch_stocks(type);

-- 启用RLS（Row Level Security）
ALTER TABLE sentiment ENABLE ROW LEVEL SECURITY;
ALTER TABLE indices ENABLE ROW LEVEL SECURITY;
ALTER TABLE strategies ENABLE ROW LEVEL SECURITY;
ALTER TABLE signals ENABLE ROW LEVEL SECURITY;
ALTER TABLE three_tier_plan ENABLE ROW LEVEL SECURITY;
ALTER TABLE watch_stocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE sectors ENABLE ROW LEVEL SECURITY;
ALTER TABLE positions ENABLE ROW LEVEL SECURITY;

-- 允许匿名读取所有数据（公开仪表盘）
CREATE POLICY "Allow anon read" ON sentiment FOR SELECT USING (true);
CREATE POLICY "Allow anon read" ON indices FOR SELECT USING (true);
CREATE POLICY "Allow anon read" ON strategies FOR SELECT USING (true);
CREATE POLICY "Allow anon read" ON signals FOR SELECT USING (true);
CREATE POLICY "Allow anon read" ON three_tier_plan FOR SELECT USING (true);
CREATE POLICY "Allow anon read" ON watch_stocks FOR SELECT USING (true);
CREATE POLICY "Allow anon read" ON sectors FOR SELECT USING (true);
CREATE POLICY "Allow anon read" ON positions FOR SELECT USING (true);

-- 允许service_role写入（用于init API）
CREATE POLICY "Service role full access" ON sentiment FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON indices FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON strategies FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON signals FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON three_tier_plan FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON watch_stocks FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON sectors FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON positions FOR ALL USING (auth.role() = 'service_role');

-- 插入5/15真实数据

-- 情绪数据
INSERT INTO sentiment (up_count, down_count, limit_up, limit_down, broken_rate, phase, dimension)
VALUES (1692, 3404, 73, 45, 27.7, '冰点', '1.0');

-- 四大指数
INSERT INTO indices (code, name, value, change) VALUES
('000001', '上证指数', 4135.39, -1.02),
('399001', '深证成指', 15561.37, -1.17),
('399006', '创业板指', 3929.06, -0.56),
('000688', '科创50', 987.65, 0.88);

-- 三维度策略
INSERT INTO strategies (code, name, status, signals, candidates, win_rate, avg_return, trade_count) VALUES
('1.0', '情绪极值打板', '激活',
 '[{"time":"09:25","content":"蒙娜丽莎竞价爆量 一字板(4板→6板穿越)","type":"success"},{"time":"09:25","content":"利仁科技一字板(3板→5板穿越)","type":"success"},{"time":"10:00","content":"科士达B型成立(低开57.23→反弹59.08)","type":"success"},{"time":"11:00","content":"英维克A型初步成立(V反103.70)","type":"info"},{"time":"14:00","content":"🚨情绪急跌至1530涨！1.0主导确认","type":"danger"}]',
 '[{"name":"英维克","code":"002837","pattern":"A型分歧","position":"2成","status":"等双底"},{"name":"科士达","code":"002518","pattern":"B型分歧","position":"2成","status":"偏离大不追"},{"name":"和远气体","code":"002971","pattern":"2板回调","position":"观察","status":"等均线"}]',
 72, 5.8, 18),

('2.0', '板块轮动卡位', '休眠',
 '[{"time":"09:30","content":"化工链开盘强势(多氟多/滨化)","type":"info"},{"time":"13:30","content":"机器人午后异动(巨轮智能39亿)","type":"info"},{"time":"--","content":"冰点期2.0维度休眠，等880005>2500","type":"warning"}]',
 '[{"name":"巨轮智能","code":"002031","pattern":"机器人卡位","position":"2成","status":"等回踩8.40"},{"name":"多氟多","code":"002407","pattern":"化工链卡位","position":"2成","status":"等回踩33-35"},{"name":"润泽科技","code":"300442","pattern":"IDC卡位","position":"2成","status":"等回踩102"}]',
 65, 4.2, 12),

('3.0', '容量趋势持股', '休眠(冰点熔断)',
 '[{"time":"10:30","content":"杰华特-6.90%止损！MA5破位","type":"danger"},{"time":"--","content":"冰点880005<2500，3.0强制休眠","type":"warning"}]',
 '[{"name":"英维克","code":"002837","pattern":"MA5回踩","position":"休眠","status":"等880005>2500"},{"name":"科士达","code":"002518","pattern":"MA10回踩","position":"休眠","status":"等880005>2500"}]',
 55, 5.6, 8);

-- 实时信号
INSERT INTO signals (time, type, content, level, dimension) VALUES
('09:25', '买点', '蒙娜丽莎竞价爆量 一字板4→6板穿越', 'green', '1.0'),
('09:25', '买点', '利仁科技一字板3→5板穿越', 'green', '1.0'),
('09:30', '告警', '化工链开盘强势 多氟多/滨化股份涨停', 'yellow', '2.0'),
('10:00', '买点', '科士达B型成立(低开→反弹+2.43%)', 'green', '1.0'),
('10:30', '卖点', '杰华特-6.90%止损 MA5破位', 'red', '3.0'),
('11:00', '买点', '英维克A型初步成立 V反103.70', 'green', '1.0'),
('11:30', '告警', '盘中假修复 涨跌家数2853(高位)', 'yellow', '全局'),
('13:30', '告警', '机器人午后异动 巨轮智能39亿涨停', 'yellow', '2.0'),
('14:00', '卖点', '🚨情绪急跌至1530涨！1.0主导确认', 'red', '全局'),
('15:00', '告警', '收盘冰点确认 1692涨/3404跌 炸板率27.7%', 'yellow', '全局');

-- 三档计划
INSERT INTO three_tier_plan (tier, stock, code, pattern, trigger, position, status) VALUES
('①首选', '英维克', '002837', 'A型分歧低吸', '竞价高开→分时双底不破102', '2成', 'A型成立但买点未到'),
('②次选', '科士达', '002518', 'B型分歧低吸', '分时回踩MA10(55)企稳', '2成', 'B型成立但偏离+12%'),
('③观察', '和远气体', '002971', '2板回调均线', '回调均线企稳', '观察', '等确认');

-- 关注/回避股票
INSERT INTO watch_stocks (name, code, reason, status, type) VALUES
('蒙娜丽莎', '002918', '6板穿越', '涨停✅', 'watch'),
('利仁科技', '001259', '5板穿越', '涨停✅', 'watch'),
('英维克', '002837', 'A型分歧', '-1.67%', 'watch'),
('科士达', '002518', 'B型分歧', '+0.42%', 'watch'),
('润泽科技', '300442', 'IDC卡位', '+2.80%', 'watch'),
('巨轮智能', '002031', '机器人', '涨停', 'watch'),
('多氟多', '002407', '化工链龙头', '涨停56亿', 'watch'),
('杰华特', '688141', 'MA5破位止损', '-6.90%', 'avoid'),
('大唐发电', '601991', '8板高位风险', '反包1板', 'avoid'),
('蔚蓝锂芯', '002245', '昨日炸板弱', '-2.89%', 'avoid');

-- 板块热度
INSERT INTO sectors (name, change, amount, rank) VALUES
('化工链', 4.5, 100, 1),
('电力', 1.8, 140, 2),
('通用设备', 1.5, 70, 3),
('机器人', 2.3, 55, 4),
('电机', 1.2, 24, 5),
('电子化学', 0.9, 27, 6),
('汽车零部件', 0.6, 8, 7),
('家居', -0.3, 12, 8),
('房地产', -1.2, 2, 9),
('银行', -0.8, 5, 10);

-- 仓位管理
INSERT INTO positions (total_percent, cash, strategy_positions) VALUES
(30, 70, '[{"dimension":"1.0","percent":30,"stocks":["英维克(待确认)","科士达(待确认)"]},{"dimension":"2.0","percent":0,"stocks":[]},{"dimension":"3.0","percent":0,"stocks":["休眠"]}]');
