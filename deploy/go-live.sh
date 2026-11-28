#!/usr/bin/env bash
# 上线（root 在服务器上执行）：把静态站规则写进宝塔给站点预留的「伪静态」文件。
#   bash go-live.sh          colors.septem.me 指向 /srv/colors/current
#   bash go-live.sh --revert 恢复成上线前的规则
# colors.septem.me 的站点要先在宝塔里建好（并申请证书），至少完成过一次部署。
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
RW=/www/server/panel/vhost/rewrite
SITE=colors.septem.me
SRC="$HERE/nginx-$SITE.conf"

# 宝塔按站点类型给伪静态文件起名，常见是 html_<域名>.conf
conf=""
for f in "$RW/html_$SITE.conf" "$RW/$SITE.conf"; do
  [ -f "$f" ] && { conf="$f"; break; }
done
[ -n "$conf" ] || { echo "宝塔里还没有 $SITE 这个站点（找不到 $RW/html_$SITE.conf）" >&2; exit 1; }
bak="$conf.before-static"

if [ "${1:-}" = "--revert" ]; then
  [ -f "$bak" ] || { echo "没有备份 $bak" >&2; exit 1; }
  cp "$bak" "$conf"
else
  [ -s /srv/colors/current/index.html ] || { echo "/srv/colors/current 里还没有站点文件，先完成一次部署" >&2; exit 1; }
  [ -f "$bak" ] || cp "$conf" "$bak"
  cp "$SRC" "$conf"
fi

if ! nginx -t; then
  echo "Nginx 配置检查失败，恢复原规则" >&2
  cp "$bak" "$conf"
  exit 1
fi
nginx -s reload
echo "完成。"
