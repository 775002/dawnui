# DawnUI · Cloudflare 发布

官网 [dawnui.csuyincs.dpdns.org](https://dawnui.csuyincs.dpdns.org/) 仅使用 Workers Static Assets。组件服务位于 `https://mcp.csuyincs.dpdns.org/mcp`，支持 Streamable HTTP，无需密钥。两者使用独立部署和自定义域名，均不依赖 Vercel。仓库通过 vercel.json 禁用 Git 自动部署。

## 自动发布

在两个 Worker 的 Settings → Build 中分别绑定同一仓库 `csuyincs-creator/dawnui`，根目录均为仓库根目录，生产分支为 `main`，关闭其他分支的预览构建。构建凭据由 Cloudflare 管理。

| Worker | Build command | Deploy command |
| --- | --- | --- |
| dawnui-site | `npm test && npm run build:site` | `npx wrangler@4.176.0 deploy -c wrangler.site.jsonc` |
| dawnui-mcp | `npm test && npm run build:mcp` | `npx wrangler@4.176.0 deploy -c wrangler.jsonc` |

推送后两个构建各自运行，完成时间可能不同。等待两项成功后，在对应提交的工作区运行 `npm run check:release`。该命令将官网和 MCP 的 `/version.json` 与本地 HEAD 比对，也可以用 `npm run check:release -- <完整提交号>` 指定版本。再运行 `npm run check:site` 和 `npm run check:mcp` 验证网页和工具。若其中一项失败，检查对应 Worker 的构建日志并重试同一提交。

## 手动发布与回退

使用 Node.js 22.13+。先用 Wrangler 登录有权限的 Cloudflare 账号。其他维护者自建部署时需更换配置和源码中的域名。不要提交凭据。

```sh
export WORKERS_CI_COMMIT_SHA="$(git rev-parse HEAD)"
npm ci
npm test
npm run build:site
npm run build:mcp
npx wrangler@4.176.0 deploy -c wrangler.site.jsonc
npx wrangler@4.176.0 deploy -c wrangler.jsonc
npm run check:site
npm run check:mcp
```

组件变动时，先在安装 Chrome 的机器上运行 npm run registry，审查导出文件并纳入同一提交。两项服务发布后分别记录版本号。回退可在 Cloudflare 控制台选择对应服务的历史版本，或检出稳定提交后重新构建和部署。

官网发布目录由 scripts/site-assets.mjs 按白名单生成，包含目录路由与 404。MCP 发布目录由 scripts/worker-assets.mjs 校验摘要后生成。两者都不应包含作品后台快照、平台凭据或开发工作区。GPT Actions 的本地样例不随官网部署。
