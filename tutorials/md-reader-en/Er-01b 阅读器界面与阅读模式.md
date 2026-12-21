# Er-01b Reader UI and reading modes

## Overview

### What makes up the reading UI?

After you open a book, the reader occupies an Obsidian tab: body in the middle, sidebar for TOC, bookmarks, and excerpts, top for reading-related controls.

| Area | Content |
|---|---|
| Body | Current chapter or page; select text to excerpt |
| Sidebar | TOC, bookmarks, excerpt summary tabs; menu **Toggle sidebar** shows or hides |
| Top controls | Automation, screenshot, bookmarks, tutorial toggles; expand or collapse the toolbar when crowded |
| Bottom | In paginated mode: previous / next screen, page number and jump; optional reading progress scale (Er-03i) |

### How do reading modes work?

Mode decides how wheel and finger advance content. Two modes cover two typical habits:

| Mode | Behavior | Best for |
|---|---|---|
| Paginated | One screen per page, fixed type area | Reading like a paper book |
| Continuous scroll | Whole chapter scrolls vertically | Long text, phone portrait |

In continuous scroll you can enable **side page-turn keys** and tap the screen sides to turn. The bottom shows previous / next screen, page status, and jump-to-page.

### Steps into the reading UI

1. In **My Bookshelf** click a book; or open a supported book file in the file list, then run **Open Weave Reader**.
2. The body renders in the current reading mode. First open may briefly unpack or build cache.
3. If open is too slow, you may see a still-loading prompt; after timeout close the tab, refresh the shelf, and retry.

## Layout and typography

### Single column vs dual column?

- Menu switches **Single column** or **Dual column**. Dual is closer to a paper spread—good for large desktop windows; narrow panes and mobile are usually clearer in single column.
- Some vertical Japanese books can try **Force horizontal** when layout does not fit.

### What can reading typography adjust?

Menu **Reading typography** affects the current reading look.

- Adjust layout and related typography parameters (trust in-app options).
- Font, size, and background follow Obsidian theme and appearance; the plugin does not ship a separate skin.
- Premium users can also open the **paragraph reading ruler** (stay in the original layout, focus by paragraph; includes a 3-day trial) or **regular reading translucent gradient**—see Er-03a.

## Body selection and marks

### How to continue a selection across pages in paginated mode?

In paginated mode, drag the selection to the page-edge continue zone and pause briefly: the page turns automatically and the selection is kept; hold to keep expanding at page pace. On desktop you can also use the wheel while dragging to continue across pages.

### What are chapter side highlight markers?

In scrolled / single-page / dual-page modes, if this chapter already has highlight excerpts, the reader’s right edge can show a chapter highlight marker rail (Premium · 3-day trial).

- Color ticks roughly follow excerpt positions in the chapter; color by highlight color or by source document.
- Hover can preview the source note (needs Page Preview / Hover Editor); click jumps back to the original.
- Full detail: Er-02h; sidebar list filter and export: Er-02c.

## TOC and sidebar

### What can TOC jump do?

- Switch the sidebar to TOC and click a chapter name; the current chapter is indicated.
- Turning past the first or last chapter prompts that you are already at the first or last.
- With Incremental Reading installed, TOC can **Add to Incremental Reading** (Er-04c).
- TOC can also generate reading-plan task lines (Er-03h).

### What other sidebar entries exist?

The sidebar can switch to the bookshelf or excerpt timeline without closing the book.

| Entry | Role |
|---|---|
| My Bookshelf | Back to shelf organization |
| This book’s **Excerpts** | Current book’s highlights and thoughts (Er-02c) |
| Whole-shelf timeline | Excerpts across books by date (Premium) |

Progress scale, pomodoro, remaining time, and reading plan each have their own article: Er-03i, Er-03f, Er-03g, Er-03h.

## What happens at the end of a book?

Reaching the end may ask whether to mark finished.

- After confirm, shelf progress stays at 100% and status is Finished.
- Marking does not change resume-position rules and does not rewrite bookmarks automatically.
- You can undo the mark anytime from the book menu on the shelf.

## FAQ

**First open is slow or still loading?**

First open may briefly unpack or build cache. After timeout close the tab, refresh the shelf, and retry.

**Vertical Japanese book layout does not fit?**

Try menu **Force horizontal**.

**Want different fonts and background?**

Font, size, and background follow Obsidian theme and appearance; the reader does not ship a separate skin (rationale: Er-00a).

---

Previous: Er-01a Install and open the bookshelf · Next: Er-01c Bookmarks, progress, and resume pins
