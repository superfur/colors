# 部署

和 septem-me 在同一台服务器上，流程也一样：推送到 `main` → GitHub Actions 检查（lint、类型、构建）→ SSH 到服务器执行 `deploy/deploy.sh`：

1. 从 GitHub 拉代码差异（服务器用本仓库专用的只读部署密钥，走 `ssh.github.com:443`）
2. 从 npmmirror 装依赖、在服务器上 `next build`，得到静态站 `out/`
3. 复制到 `/srv/colors/releases/<提交号>/`，把 `current` 软链指过去
4. 通过本机 Nginx 读 `version.txt`，线上版本不对就切回上一版

区别只有一点：这个站是纯静态文件，Nginx 直接读 `/srv/colors/current`，没有 systemd 服务、不占端口和内存。

不用 Docker，也不跨境传构建产物。字体来自 `@fontsource/*` 依赖，和依赖一起从 npmmirror 装，构建时不访问 Google。

## 服务器上的布局

| 路径 | 内容 |
|---|---|
| `/srv/colors/repo` | 代码仓库（构建目录，保留 `node_modules` 做缓存） |
| `/srv/colors/releases/<提交号>` | 构建产物（约 30 MB），保留最近 3 个 |
| `/srv/colors/current` | 指向线上版本，Nginx 的根目录 |
| `/srv/colors/build.log` | 最近一次构建输出 |
| `/srv/colors/go-live.sh`、`nginx-colors.septem.me.conf` | 每次部署从仓库的 `deploy/` 覆盖 |

Node 24（`/opt/node24`）、bun（`~deploy/.bun`）和 deploy 用户沿用 septem-me 装好的。

## 第一次上线

1. **建仓库并推送**（本机）：在 GitHub 新建仓库后
   ```bash
   git remote add origin git@github.com:superfur/colors.git
   git push -u origin main
   ```
2. **域名和站点**：给 `colors.septem.me` 加 DNS 解析到服务器；在宝塔里新建站点 `colors.septem.me`（纯静态即可）并申请证书。
3. **服务器初始化**（root，一次性）：把 `deploy/server-setup.sh` 传到服务器执行，仓库名不是 `superfur/colors` 时作为参数传入。按它最后的提示把输出的公钥加到本仓库的 Deploy keys（只读），再以 deploy 身份克隆仓库。
4. **配置仓库**（本机）。Actions 登录服务器用的还是 septem-me 那把部署密钥，deploy 用户已经信任它：
   ```bash
   gh secret set SSH_HOST --body "<服务器IP>"
   gh secret set SSH_USER --body "deploy"
   gh secret set SSH_PRIVATE_KEY < ~/.ssh/septem_me_deploy
   ssh-keyscan -t ed25519 <服务器IP> | gh secret set SSH_KNOWN_HOSTS
   gh variable set DEPLOY_ENABLED --body "true"
   ```
5. **部署一次**：`gh workflow run deploy`。这时站点还没接上 Nginx，脚本会提示「没能从 Nginx 取到版本号」，属于正常。
6. **接上 Nginx**（root，一次性）：
   ```bash
   ssh root@<服务器IP> "bash /srv/colors/go-live.sh"          # 上线
   ssh root@<服务器IP> "bash /srv/colors/go-live.sh --revert" # 恢复
   ```

之后每次推送到 `main` 都会自动部署。

## 日常

```bash
# 手动部署或回滚到某个提交
ssh deploy@<服务器IP> "bash -s -- <提交号>" < deploy/deploy.sh

# 看线上是哪个版本
curl https://colors.septem.me/version.txt
```

构建失败时看 `/srv/colors/build.log`。改了 `deploy/nginx/colors.septem.me.conf` 之后要重新执行一次 `go-live.sh` 才会生效。

## 没验证过的地方

这套脚本是照 septem-me 的写法改的，写的时候没有服务器权限，没有在服务器上实际跑过。第一次上线时留意：

- `@fontsource` 的中日韩字体包解压后约 270 MB，第一次 `bun install` 会比较慢。
- 宝塔生成的站点配置里如果已有 `location /`，和伪静态里的 `location ^~ /` 不冲突（修饰符不同）；`nginx -t` 不过时 `go-live.sh` 会自动恢复原规则。
