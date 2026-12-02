## The incremental reading calendar is the main surface for browsing pending, scheduled, and overdue reading points by date.

The month heatmap also shows which days are heavy or empty.

### What the layout looks like
1. **Top:** month heatmap
2. **Bottom:** reading materials for the selected day
3. **Toolbar:** add, search, continue-reading suggestions, tutorial, more

Ways to open it:
- Ribbon calendar icon
- Command `Open incremental reading calendar`
- Open a `.irdeck` and switch between topic view and calendar

### Daily loop
1. Open the calendar on today (or the day you mean to work).
2. Prefer overdue and high-priority items.
3. Open a point and resume in the source. Markdown points with `#^blockId` can also open the paragraph workbench by default. See `Ir-02d 段落阅读工作台`.
4. Mark progress when done. You can also suspend, reschedule, or archive.
5. Capture with `+` / `Add link`. Bulk-split with `More` → `Import reading materials`.

### Toolbar
| Control | Role |
|---------|------|
| `+` / `Add link` | Create one reading point (daily entry) |
| Search | Find materials |
| Continue-reading suggestions | Extra suggestions; suspended items can restore to today |
| Help / tutorial | In-plugin short tutorial |
| More | Import, update subscriptions, data management, view modes, and more |

Click the **topic chip** next to the month title to filter All or one topic.

### Continuous reading (premium)
When one source was split into many points, continuous reading lets you advance by source.

1. Reading-point context menu → `More actions` → `Continuous reading`
2. An expand control shows siblings from the same source. Parent/child trees can show child completion under the parent.

Without activation, the entry may appear locked under Advanced feature preview.

### Suspend
Menus often say `Suspend`. The suggestions panel may say `Suspended`. Both mean the same parked state. Restore to today when ready.

### Free and premium (calendar-related)
Calendar + Markdown main flow is free. Common premium surfaces include continuous reading, bulk actions, calendar list options, reading timer, paragraph workbench, analytics, PDF/EPUB import, folder subscription, associated notes, and load & deferral.
