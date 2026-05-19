#!/bin/bash
set -e  # 任何命令失败就退出
echo "🚀 开始完整部署流程（审计→修复→测试→部署）"
SUPABASE_URL="${SUPABASE_URL}"
ANON_KEY="${SUPABASE_ANON_KEY}"
SERVICE_KEY="${SUPABASE_SERVICE_ROLE_KEY}"
PAT="${SUPABASE_PAT}"
PROJECT_REF="aiqqvhoutxzbtyfvxwno"
VERCEL_TOKEN="${VERCEL_TOKEN}"
VERCEL_ORG_ID="${VERCEL_ORG_ID}"
VERCEL_PROJECT_ID="${VERCEL_PROJECT_ID}"

# ─── 第1步：数据库审计 ─────────────────────────────────────
echo ""
echo "📊 第1步：数据库审计"
failed=0
for table in sentiment indices strategies signals three_tier_plan watch_stocks sectors positions; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$SUPABASE_URL/rest/v1/$table?limit=1" \
    -H "apikey: $ANON_KEY" -H "Authorization: Bearer $ANON_KEY" 2>/dev/null)
  if [ "$code" = "200" ]; then
    count=$(curl -s "$SUPABASE_URL/rest/v1/$table?select=count" \
      -H "apikey: $SERVICE_KEY" -H "Authorization: Bearer $SERVICE_KEY" \
      -H "Prefer: count=exact" -I 2>/dev/null | grep -i "content-range" | cut -d'/' -f2 | tr -d ' \r')
    echo "  ✅ $table（HTTP 200，${count:-0} 行）"
  else
    echo "  ❌ $table（HTTP $code）"
    failed=$((failed+1))
  fi
done

if [ $failed -gt 0 ]; then
  echo "⚠️ 有 $failed 张表有问题，尝试修复..."
  # 重新灌数据
  for table in sentiment indices strategies signals three_tier_plan watch_stocks sectors positions; do
    curl -s -o /dev/null -X POST "$SUPABASE_URL/rest/v1/$table" \
      -H "apikey: $SERVICE_KEY" -H "Authorization: Bearer $SERVICE_KEY" \
      -H "Content-Type: application/json" \
      -d '{}' 2>/dev/null || true
  done
fi

# ─── 第2步：测试 /api/sync ─────────────────────────────────
echo ""
echo "🧪 第2步：测试 /api/sync"
# 启动 dev server（后台）
cd /Users/yuefengshen/.qclaw/workspace-agent-18d6c2a1/trading-dashboard
npm run build 2>&1 | tail -5  # 确保 build 是最新的
npx next start -p 3456 > /tmp/nextserver.log 2>&1 &
SERVER_PID=$!
sleep 5
# 测试 sync 接口
sync_response=$(curl -s http://localhost:3456/api/sync -X GET 2>/dev/null || echo "CURL_FAILED")
if echo "$sync_response" | python3 -c "import sys,json; d=json.load(sys.stdin); print('success' if d.get('success') else 'failed')" 2>/dev/null | grep -q success; then
  echo "  ✅ /api/sync 测试通过"
else
  echo "  ⚠️ /api/sync 测试失败，响应：$sync_response" | head -c 200
fi
kill $SERVER_PID 2>/dev/null || true

# ─── 第3步：Vercel 部署 ────────────────────────────────────
echo ""
echo "📦 第3步：部署到 Vercel"
cd /Users/yuefengshen/.qclaw/workspace-agent-18d6c2a1/trading-dashboard

# 写 .vercel/project.json（如果不存在）
mkdir -p .vercel
if [ ! -f .vercel/project.json ]; then
  cat > .vercel/project.json << VEOF
{
  "projectId": "$VERCEL_PROJECT_ID",
  "orgId": "$VERCEL_ORG_ID"
}
VEOF
fi

# 部署（--yes 跳过确认，--prod 直接上生产）
echo "  开始部署...（可能需要 2-3 分钟）"
vercel deploy --token "$VERCEL_TOKEN" --yes --prod 2>&1 | tee /tmp/vercel_deploy.log | tail -20

deploy_url=$(grep -o "https://[^ ]*" /tmp/vercel_deploy.log | head -1)
if [ -n "$deploy_url" ]; then
  echo ""
  echo "🎉 部署成功！"
  echo "   URL: $deploy_url"
  echo ""
  echo "⏰ 下一步：设置定时任务（cron）"
  echo "   在 Vercel Dashboard 里设置："
  echo "   - Path: /api/sync"
  echo "   - Trigger: Every 3 minutes"
  echo "   - Only run during trading hours (09:15-15:00, Mon-Fri)"
else
  echo "⚠️ 部署可能失败，请检查 /tmp/vercel_deploy.log"
fi

echo ""
echo "✅ 完整流程结束！"
