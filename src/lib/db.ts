import Database from 'better-sqlite3';
import path from 'path';

// 数据库文件路径
const dbPath = path.join(process.cwd(), 'data', 'trading.db');

// 确保data目录存在
import fs from 'fs';
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 创建数据库连接
const db = new Database(dbPath);

// 启用外键约束
db.pragma('journal_mode = WAL');

// 初始化数据库表
export function initDatabase() {
  // 情绪数据表
  db.exec(`
    CREATE TABLE IF NOT EXISTS sentiment (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      up_count INTEGER NOT NULL,
      down_count INTEGER NOT NULL,
      limit_up INTEGER NOT NULL,
      limit_down INTEGER NOT NULL,
      broken_rate REAL NOT NULL,
      phase TEXT NOT NULL,
      dimension TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_sentiment_timestamp ON sentiment(timestamp);
  `);

  // 指数数据表
  db.exec(`
    CREATE TABLE IF NOT EXISTS indices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      value REAL NOT NULL,
      change REAL NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_indices_timestamp ON indices(timestamp);
  `);

  // 策略状态表
  db.exec(`
    CREATE TABLE IF NOT EXISTS strategies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      status TEXT NOT NULL,
      signals TEXT,
      candidates TEXT,
      win_rate REAL DEFAULT 0,
      avg_return REAL DEFAULT 0,
      trade_count INTEGER DEFAULT 0
    );
  `);

  // 实时信号表
  db.exec(`
    CREATE TABLE IF NOT EXISTS signals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      time TEXT NOT NULL,
      type TEXT NOT NULL,
      content TEXT NOT NULL,
      level TEXT NOT NULL,
      dimension TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_signals_timestamp ON signals(timestamp);
  `);

  // 三档计划表
  db.exec(`
    CREATE TABLE IF NOT EXISTS three_tier_plan (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      tier TEXT NOT NULL,
      stock TEXT NOT NULL,
      code TEXT NOT NULL,
      pattern TEXT NOT NULL,
      trigger TEXT NOT NULL,
      position TEXT NOT NULL,
      status TEXT NOT NULL
    );
  `);

  // 关注/回避股表
  db.exec(`
    CREATE TABLE IF NOT EXISTS watch_stocks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      name TEXT NOT NULL,
      code TEXT NOT NULL,
      reason TEXT NOT NULL,
      status TEXT NOT NULL,
      type TEXT NOT NULL,
      UNIQUE(code, type)
    );
  `);

  // 板块热度表
  db.exec(`
    CREATE TABLE IF NOT EXISTS sectors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      name TEXT UNIQUE NOT NULL,
      change REAL NOT NULL,
      amount REAL NOT NULL,
      rank INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_sectors_timestamp ON sectors(timestamp);
  `);

  // 仓位管理表
  db.exec(`
    CREATE TABLE IF NOT EXISTS positions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      total_percent REAL NOT NULL,
      cash REAL NOT NULL,
      strategy_positions TEXT
    );
  `);

  console.log('✅ Database initialized successfully');
}

// 初始化数据库
initDatabase();

export default db;

// ========== 数据访问函数 ==========

// 情绪数据
export function getLatestSentiment() {
  return db.prepare('SELECT * FROM sentiment ORDER BY timestamp DESC LIMIT 1').get() as any;
}

export function insertSentiment(data: {
  up_count: number;
  down_count: number;
  limit_up: number;
  limit_down: number;
  broken_rate: number;
  phase: string;
  dimension: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO sentiment (up_count, down_count, limit_up, limit_down, broken_rate, phase, dimension)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  return stmt.run(
    data.up_count,
    data.down_count,
    data.limit_up,
    data.limit_down,
    data.broken_rate,
    data.phase,
    data.dimension
  );
}

// 指数数据
export function getAllIndices() {
  return db.prepare('SELECT * FROM indices ORDER BY code').all() as any[];
}

export function upsertIndex(data: { code: string; name: string; value: number; change: number }) {
  const stmt = db.prepare(`
    INSERT INTO indices (code, name, value, change)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(code) DO UPDATE SET 
      name = excluded.name,
      value = excluded.value,
      change = excluded.change,
      timestamp = CURRENT_TIMESTAMP
  `);
  return stmt.run(data.code, data.name, data.value, data.change);
}

// 策略状态
export function getAllStrategies() {
  return db.prepare('SELECT * FROM strategies ORDER BY code').all() as any[];
}

export function upsertStrategy(data: {
  code: string;
  name: string;
  status: string;
  signals?: string;
  candidates?: string;
  win_rate?: number;
  avg_return?: number;
  trade_count?: number;
}) {
  const stmt = db.prepare(`
    INSERT INTO strategies (code, name, status, signals, candidates, win_rate, avg_return, trade_count)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(code) DO UPDATE SET 
      name = excluded.name,
      status = excluded.status,
      signals = excluded.signals,
      candidates = excluded.candidates,
      win_rate = excluded.win_rate,
      avg_return = excluded.avg_return,
      trade_count = excluded.trade_count,
      updated_at = CURRENT_TIMESTAMP
  `);
  return stmt.run(
    data.code,
    data.name,
    data.status,
    data.signals || null,
    data.candidates || null,
    data.win_rate || 0,
    data.avg_return || 0,
    data.trade_count || 0
  );
}

// 实时信号
export function getRecentSignals(limit = 20) {
  return db.prepare('SELECT * FROM signals ORDER BY timestamp DESC LIMIT ?').all(limit) as any[];
}

export function insertSignal(data: {
  time: string;
  type: string;
  content: string;
  level: string;
  dimension?: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO signals (time, type, content, level, dimension)
    VALUES (?, ?, ?, ?, ?)
  `);
  return stmt.run(data.time, data.type, data.content, data.level, data.dimension || null);
}

// 三档计划
export function getThreeTierPlan() {
  return db.prepare('SELECT * FROM three_tier_plan ORDER BY id').all() as any[];
}

export function clearAndInsertThreeTierPlan(plans: Array<{
  tier: string;
  stock: string;
  code: string;
  pattern: string;
  trigger: string;
  position: string;
  status: string;
}>) {
  const deleteStmt = db.prepare('DELETE FROM three_tier_plan');
  const insertStmt = db.prepare(`
    INSERT INTO three_tier_plan (tier, stock, code, pattern, trigger, position, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  
  const transaction = db.transaction(() => {
    deleteStmt.run();
    for (const plan of plans) {
      insertStmt.run(plan.tier, plan.stock, plan.code, plan.pattern, plan.trigger, plan.position, plan.status);
    }
  });
  
  return transaction();
}

// 关注/回避股
export function getWatchStocks() {
  return db.prepare('SELECT * FROM watch_stocks ORDER BY type, id').all() as any[];
}

export function upsertWatchStock(data: {
  name: string;
  code: string;
  reason: string;
  status: string;
  type: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO watch_stocks (name, code, reason, status, type)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(code, type) DO UPDATE SET 
      name = excluded.name,
      reason = excluded.reason,
      status = excluded.status,
      updated_at = CURRENT_TIMESTAMP
  `);
  return stmt.run(data.name, data.code, data.reason, data.status, data.type);
}

// 板块热度
export function getAllSectors() {
  return db.prepare('SELECT * FROM sectors ORDER BY rank').all() as any[];
}

export function upsertSector(data: { name: string; change: number; amount: number; rank: number }) {
  const stmt = db.prepare(`
    INSERT INTO sectors (name, change, amount, rank)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(name) DO UPDATE SET 
      change = excluded.change,
      amount = excluded.amount,
      rank = excluded.rank,
      timestamp = CURRENT_TIMESTAMP
  `);
  return stmt.run(data.name, data.change, data.amount, data.rank);
}

// 仓位管理
export function getLatestPosition() {
  return db.prepare('SELECT * FROM positions ORDER BY updated_at DESC LIMIT 1').get() as any;
}

export function insertPosition(data: { total_percent: number; cash: number; strategy_positions?: string }) {
  const stmt = db.prepare(`
    INSERT INTO positions (total_percent, cash, strategy_positions)
    VALUES (?, ?, ?)
  `);
  return stmt.run(data.total_percent, data.cash, data.strategy_positions || null);
}

// 获取完整仪表盘数据
export function getDashboardData() {
  const sentiment = getLatestSentiment();
  const indices = getAllIndices();
  const strategies = getAllStrategies();
  const signals = getRecentSignals(20);
  const threeTierPlan = getThreeTierPlan();
  const watchStocks = getWatchStocks();
  const sectors = getAllSectors();
  const position = getLatestPosition();
  
  return {
    sentiment,
    indices,
    strategies,
    signals,
    threeTierPlan,
    watchStocks,
    sectors,
    position,
  };
}
