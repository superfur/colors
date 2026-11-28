#!/usr/bin/env bash
# 服务器一次性初始化（root 执行，可重复执行）。前提：septem-me 的 server-setup.sh 已经跑过，
# 所以 Node 24、bun、deploy 用户都已就绪，GitHub Actions 的部署公钥也已在 deploy 用户的 authorized_keys 里。
#   bash server-setup.sh [GitHub 仓库，默认 superfur/colors]
# 做的事：建 /srv/colors、生成本仓库专用的只读密钥（GitHub 的部署密钥不能跨仓库复用）、
# 给它配一个 SSH 主机别名。不改 Nginx，不动现有站点。
set -euo pipefail

REPO_SLUG="${1:-superfur/colors}"
APP_DIR=/srv/colors
KEY=/home/deploy/.ssh/id_github_colors

[ "$(id -u)" = 0 ] || { echo "请用 root 执行" >&2; exit 1; }
id deploy >/dev/null 2>&1 || { echo "没有 deploy 用户，先跑 septem-me 的 server-setup.sh" >&2; exit 1; }
[ -x /home/deploy/.bun/bin/bun ] || { echo "没有找到 bun，先跑 septem-me 的 server-setup.sh" >&2; exit 1; }

[ -f "$KEY" ] || su - deploy -c "ssh-keygen -q -t ed25519 -N '' -C colors-server-readonly -f $KEY"
if ! grep -q '^Host github-colors$' /home/deploy/.ssh/config 2>/dev/null; then
  cat >> /home/deploy/.ssh/config <<CONF

# colors 仓库专用的只读密钥；GitHub 的 22 端口在国内不稳定，走 443
Host github-colors
  HostName ssh.github.com
  Port 443
  User git
  IdentityFile $KEY
  IdentitiesOnly yes
  StrictHostKeyChecking yes
CONF
  chown deploy:deploy /home/deploy/.ssh/config
  chmod 600 /home/deploy/.ssh/config
fi

install -d -o deploy -g deploy "$APP_DIR" "$APP_DIR/releases"

echo
echo "完成。还需要："
echo "  1. 把下面这把公钥加到 GitHub 仓库 $REPO_SLUG 的 Deploy keys（只读）："
echo "     $(cat "$KEY.pub")"
echo "  2. 以 deploy 身份克隆：su - deploy -c 'git clone git@github-colors:$REPO_SLUG.git $APP_DIR/repo'"
echo "     （GitHub 的主机公钥在 septem-me 初始化时已经写进 known_hosts）"
