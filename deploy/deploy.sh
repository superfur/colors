#!/usr/bin/env bash
# 在服务器上以 deploy 用户执行：拉源码 → 装依赖 → 构建静态站 → 切换 current 软链，线上版本不对就回滚。
#   bash deploy.sh <提交号>                 完整部署
#   bash deploy.sh <提交号> --prepare-only  只构建出发布目录，不切换
# GitHub Actions 的调用方式：ssh deploy@服务器 "bash -s -- <提交号>" < deploy/deploy.sh
# 依赖走 npmmirror，不经过跨境线路；服务器从 GitHub 只拉代码差异，很小。
# 站点是纯静态文件，Nginx 直接读 /srv/colors/current，没有进程要重启。
set -euo pipefail

SHA="${1:?用法: deploy.sh <提交号> [--prepare-only]}"
MODE="${2:-}"
APP=/srv/colors
REPO=$APP/repo
REL=$APP/releases
DOMAIN=colors.septem.me
KEEP=3

export PATH=$HOME/.bun/bin:/opt/node24/bin:$PATH
export BUN_CONFIG_REGISTRY=https://registry.npmmirror.com
export NEXT_TELEMETRY_DISABLED=1

log() { echo "[$(date +%T)] $*"; }

exec 9>"$APP/.deploy.lock"
flock -w 900 9 || { echo "另一个部署正在进行" >&2; exit 1; }

log "拉取代码 $SHA"
git -C "$REPO" fetch -q origin
git -C "$REPO" checkout -q -f "$SHA"
git -C "$REPO" clean -q -fdx -e node_modules -e .next
SHA="$(git -C "$REPO" rev-parse HEAD)"

cd "$REPO"
# go-live.sh（root 手动执行）和它用的 Nginx 规则放到固定位置
cp deploy/go-live.sh "$APP/go-live.sh"
cp deploy/nginx/colors.septem.me.conf "$APP/nginx-colors.septem.me.conf"

log "安装依赖"
bun install --frozen-lockfile
log "构建"
rm -rf out
NODE_OPTIONS=--max-old-space-size=768 bun run build > "$APP/build.log" 2>&1 || { tail -40 "$APP/build.log" >&2; exit 1; }

# 产物不完整就不发布
for f in index.html 404.html zh/cn.html ja/jp.html ko/kr.html en/west.html; do
  [ -s "out/$f" ] || { echo "构建产物缺少 $f，没有切换，线上不受影响" >&2; exit 1; }
done

DIR="$REL/$SHA"
log "生成发布目录 $DIR"
mkdir -p "$REL"
rm -rf "$DIR.tmp"
cp -a out "$DIR.tmp"
echo "$SHA" > "$DIR.tmp/version.txt"
chmod -R a+rX "$DIR.tmp" # Nginx 以 www 用户读取
rm -rf "$DIR"
mv "$DIR.tmp" "$DIR"

if [ "$MODE" = "--prepare-only" ]; then
  log "已构建，未切换"
  exit 0
fi

PREV="$(basename "$(readlink "$APP/current" 2>/dev/null || true)" 2>/dev/null || true)"

switch_to() {
  ln -sfn "$REL/$1" "$APP/current.new" && mv -T "$APP/current.new" "$APP/current"
}

# 通过本机 Nginx 取线上的版本号。站点还没执行过 go-live.sh 时取不到，返回空。
live_version() {
  curl -sk -m 5 --resolve "$DOMAIN:443:127.0.0.1" "https://$DOMAIN/version.txt" 2>/dev/null | head -c 64 | tr -d '[:space:]' || true
}

log "切换到 $SHA（当前 ${PREV:-无}）"
switch_to "$SHA"
LIVE="$(live_version)"
if [ "$LIVE" = "$SHA" ]; then
  log "线上版本已确认"
elif [[ "$LIVE" =~ ^[0-9a-f]{40}$ ]]; then
  # Nginx 在提供本站，但给出的不是新版本
  echo "线上版本是 $LIVE，不是 $SHA" >&2
  if [ -n "$PREV" ] && [ "$PREV" != "$SHA" ] && [ -d "$REL/$PREV" ]; then
    echo "回滚到 $PREV" >&2
    switch_to "$PREV"
  fi
  exit 1
else
  log "没能从 Nginx 取到版本号：站点可能还没上线（需要 root 执行一次 go-live.sh）。文件已就位。"
fi

# 只保留最近 KEEP 个发布目录（当前和上一版一定保留）
{ ls -1t "$REL" | grep -v -x -e "$SHA" -e "${PREV:-}" || true; } | tail -n +$((KEEP - 1)) | while read -r d; do rm -rf "${REL:?}/$d"; done
log "部署完成：$SHA"
