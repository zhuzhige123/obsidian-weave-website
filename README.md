# Obsidian Weave 官网

Weave 插件系列的静态官网。

## 在线访问（正式入口）

**https://obsidian-weave.xyz/**

请统一使用上述 HTTPS 地址对外宣传、插件内跳转与外链。  
`https://zhuzhige123.github.io/obsidian-weave-website/` 会由 GitHub Pages 跳转到正式域名。

### 自定义域名（GitHub Pages）

仓库根目录的 `CNAME` 文件内容必须是：

```
obsidian-weave.xyz
```

DNS（阿里云万网）需要同时具备：

| 记录类型 | 主机记录 | 记录值 |
|------|------|------|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `zhuzhige123.github.io` |

AAAA（IPv6）建议补齐，否则 GitHub 有时迟迟签不出 HTTPS 证书。

绑定后打开 **Settings → Pages**：

1. Custom domain 显示 `obsidian-weave.xyz`
2. 等待 DNS check 通过
3. 证书就绪后勾选 **Enforce HTTPS**

### 让搜索引擎收录（需你本人操作一次）

1. 打开 [Google Search Console](https://search.google.com/search-console)
2. 添加资源：网址前缀 `https://obsidian-weave.xyz/`
3. 按提示完成所有权验证
4. 提交站点地图：`https://obsidian-weave.xyz/sitemap.xml`
5. 可选：用「网址检查」请求编入索引首页与 `tutorials.html`

Bing 可到 [Bing Webmaster Tools](https://www.bing.com/webmasters) 做同样提交。

## 本地预览

在本目录启动任意静态服务器，例如：

```bat
python -m http.server 8765
```

然后打开 `http://127.0.0.1:8765/`

## 内容说明

| 文件 | 说明 |
|------|------|
| `index.html` | 纸面落地页（Hash SPA：`#suite` / `#pricing` / `#tutorials` / `#changelog` / `#sponsors`） |
| `website-embeds/changelog-embed.html` | 更新日志 iframe 壳；由同步脚本写入 `CHANGELOGS` |
| `tutorials.html` | 教程页（可 `?embed=1` 嵌入首页） |
| `terms.html` / `privacy.html` | 服务条款与隐私政策 |
| `robots.txt` / `sitemap.xml` | 搜索引擎抓取与站点地图 |
| `tutorials-data.js` | 由教程 Markdown 生成的正文数据，勿手改 |
| `tutorials/md/` | Weave Review 教程稿 |
| `tutorials/md-reader/` | Weave Reader 教程稿 |
| `tutorials/md-ir/` | Incremental Reading 教程稿 |
| `tutorials/md-mstodo/` | MS To Do Sync 教程稿 |
| `assets/website-landing/` | 落地页纸面背景、头像等 |
| `assets/brand/` | favicon / OG 图标 |
| `scripts/build-tutorials.py` | 从 Markdown 生成 `tutorials-data.js` |
| `scripts/sync-changelogs-from-github.py` | 从三款插件 GitHub Release 同步更新日志到 `website-embeds/changelog-embed.html` |
| `scripts/post-changelogs-to-discord.py` | 按插件+语言分频道发 Discord 更新日志（Webhook：`.local/discord-changelog-webhook-{plugin}-{lang}.txt`） |
| `scripts/pack-weave-series-releases.py` | 一键下载五款最新 Release、打 zip 到桌面；可选上传飞书云盘（`.local/feishu-*.txt`） |
| `scripts/admin-release-hub-server.py` | 本机管理后台（安装包 + 日下载统计）；桌面「打开 Weave 管理后台.cmd」 |
| `workers/download-counter/` | 官网短链计数 Cloudflare Worker（`/dl/*` + `/api/dl-stats`） |

支持：中英切换、获取插件 / 购买弹窗、教程与更新日志嵌入。站点为浅色纸面主题（无深色模式）。

## GitHub Pages 设置

1. 打开仓库 **Settings → Pages**
2. Source 选 **Deploy from a branch**
3. Branch 选 **main**，文件夹选 **/ (root)**
4. 保存后等待 1–2 分钟即可访问
