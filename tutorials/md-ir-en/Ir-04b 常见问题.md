## Find by symptom. If it still fails, open a GitHub Issue with Obsidian version, plugin version, and platform.

### Cannot find the incremental reading calendar
Search the command palette for `Open incremental reading calendar`, and confirm the plugin is enabled. Any leftover “main reading view” entry should already redirect. Use the calendar as the only main surface.

### New topic missing from search briefly
Wait or reopen the calendar sidebar. Confirm the `.irdeck` is under `points/` in the current data root. You can also use data management to check readability.

### Paste not recognized / import entry unavailable
Check the link is complete. Do not mix md/pdf/epub in one import batch. PDF/EPUB import needs premium. Book outline parsing needs Weave Reader.

### Subscription misses items or schedules oddly
Confirm the folder is Markdown, the rule is bound to a topic and enabled, then run `Update subscription folders` manually. Distinguish Add to today from Schedule normally—only the latter spreads due across the horizon.

### Source missing / cannot open original
Check moves, renames, and deletes. Check PDF++ / EPUB / Canvas node / block ID validity. Book resume needs Weave Reader enabled. Highlights do not become reading points by themselves.

### PDF opens the file but not the selection
Add again with a PDF++ selection / bookmark link. Path-only points cannot restore a precise selection.

### After completion it returns too late or too often
Check intervals under the unified default rhythm, daily caps, and time budget. Check suspend / archive state, and whether load deferral only affects the plan view. This scheduler is not FSRS—use Weave Review for spaced repetition. The old Process stream / Reading list choice was removed and migrated automatically.

### Paragraph workbench will not open / shows locked
The paragraph reading workbench and random roam are premium. Activate under `Settings` → `License`, or confirm Weave Review inheritance and reload. On General, you can turn off “open materials list in paragraph workbench” to use native resume. Canvas / web / EPUB points do not enter the workbench by default.

### Tag groups do nothing
Tag groups are still being improved. Prefer topics, priority, and basic scheduling.

### Premium locked / Weave Review activated but still unauthorized
Activate under `Settings` → `License`, or confirm inheritance and reload. Advanced feature preview shows entries, but they stay locked until activated.

### Topics gone after switching machines
Did you sync the data-root folder (default `weave Incremental reading/`)? Does the settings path match the real folder?
