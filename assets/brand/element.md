# Element: Weave 官网 Logo（书页新芽）

> Source: 桌面 `QQ_2026-11-30_06-10-27.png`（手绘书 + 三叶苗）  
> Kind: **raster cutout**（抠去纸纹底；顶栏透明 PNG；favicon 垫站点纸色）  
> 用途：纸面落地页顶栏、教程/条款返回标、favicon、OG  
> 官网仓：`obsidian-weave-website/assets/brand/`

---

## 一句话

打开的书页中心长出三叶幼苗：阅读生根、知识生长。墨色取站点淡紫系，贴合纸面官网气质。

---

## Tokens

| Token | Value | Notes |
|-------|-------|-------|
| `color.ink` | `#6B5A8A` | 与 `--suite-badge-text` 同系，浅纸底可读 |
| `color.favicon.bg` | `#F7F4EE` | 对齐 `--paper` |
| `size.nav` | `64px` | 首页顶栏（88px 高；线稿细节需要更大） |
| `size.tutorials` | `56px` | 教程页顶栏 |
| `size.legal` | `26px` | 条款 / 隐私返回条 |
| `mark.bg` | transparent | 顶栏不用黑底圆标 |

---

## 页面落点与跳转

| 页面 | Logo | 点击去向 |
|------|------|----------|
| `index.html` 顶栏 | 40px 透明 mark + WEAVE | `#suite`（`data-view="suite"` 回首页视图） |
| `tutorials.html` 顶栏 | 36px mark + Weave 系列 | `index.html` |
| `privacy.html` / `terms.html` | 22px mark + Weave | `./` 回首页 |
| favicon / apple-touch / og:image | 同目录 brand 资产 | — |

旧几何交织标备份在 `_backup_old_geometric/`（仅本地，勿当上线资产）。

---

## Do / Don't

- **Do** 顶栏透明叠加纸面背景；favicon 保留纸色方底。  
- **Do** 保持品牌点击回到首页 / `#suite`，不要改成死链。  
- **Don't** 再套黑底圆形「W」容器。  
- **Don't** 把 `_process_*.py`、`_preview-*`、`_size-preview-*`、`_backup_*` 当正式对外资源推送。
