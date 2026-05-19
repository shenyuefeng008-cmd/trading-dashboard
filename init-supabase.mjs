import { createClient } from '@supabase/supabase-js';

const url = '${SUPABASE_URL}';
const key = '${SUPABASE_SERVICE_ROLE_KEY}';

const supabase = createClient(url, key);

async function run() {
  // 先尝试直接用REST API创建表（通过pg）
  // Supabase不支持直接SQL执行，需要用SQL Editor或CLI
  // 改用方案：直接INSERT数据，让表自动创建（不行）
  // 最终方案：用supabase management API 或 直接curl REST API
  
  console.log('Testing connection...');
  
  // 测试：查询现有表
  const { data, error } = await supabase.from('sentiment').select('count');
  if (error) {
    console.log('Table not exists (expected):', error.code, error.message);
    console.log('Need to create tables via SQL Editor or supabase CLI');
  } else {
    console.log('Table exists:', data);
  }
}
run();
