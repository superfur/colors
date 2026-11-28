# Security Policy · 安全策略

The site is a static export with no backend, no accounts and no user data, so the attack surface is small. Issues worth reporting include a vulnerable dependency that affects the built site, a way to inject content into the pages, or a problem in the deployment scripts under `deploy/`.

**Please do not open a public issue for a security problem.** Use GitHub's private reporting instead: on the repository's **Security** tab, choose **Report a vulnerability**. You can expect a first reply within a week.

Only the latest commit on `main` is supported; that is what the live site runs.

---

本站是纯静态导出，没有后端、没有账号、不存用户数据，攻击面很小。值得报告的问题包括：影响构建产物的依赖漏洞、能向页面注入内容的途径，或 `deploy/` 下部署脚本的问题。

**安全问题请不要开公开 issue。** 请使用 GitHub 的私密报告：在仓库的 **Security** 标签页选择 **Report a vulnerability**。一周内会有初步回复。

只支持 `main` 上的最新提交，线上站点运行的就是它。
