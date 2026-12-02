## 阅读点与专题的真相来源在 Vault 数据里；插件目录主要存设置和可重建的缓存。

备份与同步时，请优先保护数据根和全部 `.irdeck` 文件。

### 两层存储
1. **Vault 数据**：专题、阅读点、材料与注册信息等。备份优先级高。
2. **插件目录**：`data.json` 设置、cache、state。多数可重建。

### Vault 数据根
默认文件夹名为 `weave Incremental reading/`，可在 `设置` → `通用` → `数据文件夹` 中修改。典型结构：

```
weave Incremental reading/
  points/                  # .irdeck 专题文件
  materials/
  registry/
  pdf-bookmark-tasks.json
  epub-bookmark-tasks.json
  IR/                      # 兼容用导入目录
  editor/                  # 段落工作台等临时编辑文件（若产生）
```

`IR/` 是历史兼容路径。日常收录请走 `添加链接` 或 `导入阅读材料`。

### `.irdeck` 专题文件
每个专题是一份 `.irdeck`，包含专题元数据与 points 数组（调度、溯源、关联等）。跨工具协作时，请以 `.irdeck` 中的记录为唯一真相。

### 插件目录
路径通常为：

`.obsidian/plugins/weave-incremental-reading/`

卸载插件不会自动删除 Vault 内已创建的 `.irdeck` 与阅读点数据。

### 数据管理与备份
入口：日历 `更多` → `数据管理`，或命令面板相关命令。

可用于专题巡检、格式统一、重复处理等。若仍有旧版 Markdown 阅读点格式，请在这里统一 / 迁移，不要继续按旧格式新建。

备份请包含整个数据根（含全部 `.irdeck`）。更改数据根路径前，确认旧目录内容已就绪。多端同步时，优先同步 Vault 数据根；插件目录下的缓存多数可重建。
