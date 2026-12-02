## Reading points and topics live in vault data. The plugin folder mainly holds settings and rebuildable caches.

When you back up or sync, protect the data root and every `.irdeck` first.

### Two layers
1. **Vault data**: topics, reading points, materials, registry. High backup priority.
2. **Plugin folder**: `data.json` settings, cache, state. Mostly rebuildable.

### Vault data root
Default folder name: `weave Incremental reading/`. Change it under `Settings` → `General` → `Data folder`. Typical layout:

```
weave Incremental reading/
  points/                  # .irdeck topic files
  materials/
  registry/
  pdf-bookmark-tasks.json
  epub-bookmark-tasks.json
  IR/                      # legacy import folder
  editor/                  # temp files for the paragraph workbench (if any)
```

`IR/` is a legacy path. For daily capture, use `Add link` or `Import reading materials`.

### `.irdeck` topic files
Each topic is one `.irdeck`: topic metadata plus a points array (schedule, resume, associations, and more). Across tools, treat `.irdeck` records as the single source of truth.

### Plugin folder
Usually:

`.obsidian/plugins/weave-incremental-reading/`

Uninstalling does not auto-delete vault `.irdeck` data.

### Data management and backup
Entry: calendar `More` → `Data management`, or matching commands.

Use it for topic inspection, format unify, duplicate handling, and related maintenance. If old Markdown reading-point formats remain, migrate here. Do not keep creating in the legacy shape.

Back up the whole data root (all `.irdeck` files). Confirm the old folder is ready before changing the data-root path. Prefer syncing the vault data root across devices. Plugin-folder caches can usually be rebuilt.
