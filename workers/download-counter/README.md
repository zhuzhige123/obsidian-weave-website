# Weave 下载短链计数 Worker

挂在 `obsidian-weave.xyz`：

- `GET /dl/weave|reader|ir|exam|todo|all`：计数 + 302 跳转到真实文件
- `GET /api/dl-stats?days=30`：管理后台读取日下载（需 Bearer token）
- `POST /api/dl-targets`：写入各短链目标 URL（需 Bearer token）

## 一次性配置

1. 安装并登录 Wrangler：`npm i -g wrangler` → `wrangler login`
2. 创建 KV：`wrangler kv namespace create DOWNLOAD_STATS`
3. 把返回的 id 填进 `wrangler.toml`
4. 设置密钥：`wrangler secret put STATS_TOKEN`
5. 部署：`wrangler deploy`
6. 在 Cloudflare 给域名加路由：`obsidian-weave.xyz/dl/*` 与 `obsidian-weave.xyz/api/dl-stats*`、`/api/dl-targets*`

## 本机管理后台对接

官网仓 `.local/`：

- `dl-stats-api-url.txt` → `https://obsidian-weave.xyz/api/dl-stats`
- `dl-stats-api-token.txt` → 与 `STATS_TOKEN` 相同
- `dl-short-base.txt` → `https://obsidian-weave.xyz/dl`（可选）

未部署 Worker 时，本机服务仍可用 `http://127.0.0.1:8766/dl/...` 做本地计数与跳转。
