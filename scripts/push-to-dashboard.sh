#!/bin/bash
# ============================================================
# 龙虾数据推送脚本 — 将 cron 抓取的数据推送到驾驶舱
# ============================================================
# 用法:
#   push-to-dashboard.sh <json-file-or-"-"for-stdin>
#   push-to-dashboard.sh sentiment.json
#   echo '{"sentiment":{...}}' | push-to-dashboard.sh -
#
# 环境变量:
#   DASHBOARD_URL (默认: https://trading-dashboard-vert-three.vercel.app)
#   PUSH_TOKEN    (默认: lobster-push-2026)
# ============================================================

set -euo pipefail

DASHBOARD_URL="${DASHBOARD_URL:-https://trading-dashboard-vert-three.vercel.app}"
PUSH_TOKEN="${PUSH_TOKEN:-lobster-push-2026}"

# 读取 JSON 数据
if [ "${1:-}" = "-" ]; then
  DATA=$(cat)
elif [ -f "${1:-}" ]; then
  DATA=$(cat "$1")
else
  echo "用法: $0 <json-file|->"
  echo "示例: $0 /tmp/sentiment.json"
  echo '      echo '\''{"sentiment":{...}}'\'' | $0 -'
  exit 1
fi

# 推送
RESPONSE=$(curl -s -X POST \
  "${DASHBOARD_URL}/api/collect" \
  -H "Content-Type: application/json" \
  -H "X-Push-Token: ${PUSH_TOKEN}" \
  -d "$DATA" \
  --max-time 15)

# 检查结果
SUCCESS=$(echo "$RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin).get('success',False))" 2>/dev/null || echo "False")

if [ "$SUCCESS" = "True" ]; then
  echo "✅ 推送成功: $(echo "$RESPONSE" | python3 -c "import sys,json; d=json.load(sys.stdin); print(json.dumps(d.get('results',{}), ensure_ascii=False))" 2>/dev/null || echo "$RESPONSE")"
else
  echo "❌ 推送失败: $RESPONSE"
  exit 1
fi
