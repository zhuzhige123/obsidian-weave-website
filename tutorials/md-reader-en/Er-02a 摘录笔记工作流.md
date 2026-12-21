# Er-02a Excerpt workflow

## Overview

### What is the excerpt workflow?

In the reader body, select text and tap Highlight on the toolbar; the excerpt is saved into the Markdown file you chose. Body echo uses the backlink info in the excerpt annotation block. The loop is:

**Select → choose destination → write file → echo → sync**.

Read this article fully to see how destinations are decided and how echo works; before troubleshooting “highlight disappeared,” check the switch-combination table below.

### Where can excerpts land?

| Place | Action | Best for |
|---|---|---|
| Book excerpt note (md, default) | Setting **Highlights auto-write to book excerpt note** | Highlight first, organize later |
| A Markdown note you choose | Top **Automation** | Writing into one note while reading |
| Canvas board | Menu **Canvas mind map** binding | Marginote-style mind maps |
| Weave Review deck | Selection bar **Create card** | FSRS6 review of important excerpts |

### How do the two switches decide destination?

**Highlights auto-write to book excerpt note** is in reader settings (on by default); **Automation** is on the reader top bar (off by default). They are independent; results combine into one table:

| Auto-write to book excerpt note | Automation | Excerpt lands in |
|---|---|---|
| On | Off | Book excerpt note—create or append by book title |
| On | On | Cursor in current Markdown, or bound Canvas (Automation wins) |
| Off | Off | No destination—highlights do not persist |
| Off | On | Cursor in current Markdown, or bound Canvas |

Turning off the first does not affect Automation insert or Canvas; turning off Automation does not affect the first. Selection-bar **Copy** is always available—content goes to the clipboard for other apps.

Book excerpt notes carry book backlinks and frontmatter ids for body echo and sidebar index. Why two switches: Er-00a.

## Workflow examples

#### Example 1: Highlight first, organize later (default)

Keep **Highlights auto-write to book excerpt note** on and top **Automation** off—that is the default; no extra setup. Select text and highlight while reading; excerpts create or append a Markdown named after the book in Obsidian’s default new-note folder, with book backlinks and body echo.

#### Example 2: Write into one note while reading

1. Create or open a Markdown as this book’s reading note.
2. Place the cursor where excerpts should insert.
3. Open the book and turn on top **Automation**.
4. Select body text and create a highlight or excerpt from the selection bar.
5. Switch back to the note and confirm insert with a clickable book backlink.
6. Click the book icon or link in the note to jump to the matching place in the book.

Note: Automation insert fails if there is no active Markdown editor. Keep the note tab open and the cursor in the edit area before inserting.

#### Example 3: Lay excerpts out as a mind map

In menu **Canvas mind map**, bind a canvas; excerpts become board nodes. Full flow: Er-02e.

## Selection toolbar

| Action | Result |
|---|---|
| Choose color | Five-color highlights (Er-02b) |
| Insert excerpt | Writes into the current note when Automation is on |
| Copy | Clipboard; may include link formats |
| Add thought | Short comment attached to that excerpt |
| Copy plain text | No styles or links |
| Create card | Fills Weave Review’s create flow (plugin required) |
| Add to vocabulary | Needs related capability (Er-03b) |

## Echo: how notes and body point at each other

After writing a note, the reader scans book location info in excerpts and paints highlights on matching sentences in the original.

- Same excerpt: color changes and thoughts update echo when possible.
- In notes or Canvas, click the book icon to jump back (precise location may need Premium—Er-02d).
- Delete that excerpt in the note and body echo disappears with it.

Echo depends on note content—there is no separate unrelated highlight library. **Editing the note is editing this book’s marks.**

## Multi-device

Excerpts live in vault files and stay consistent across devices via whatever sync you use.

- Sync the whole vault: official Sync, iCloud, cloud sync of the vault, etc.
- You need not force-sync cache under `.obsidian/plugins/weave-epub-reader/`.
- On a new device, open notes first to confirm excerpts, then open the book to check echo.

Full sync scope: Er-04b.

## FAQ

### Why do highlights vanish quickly?

There is only one direction of cause: they never landed in a vault file.

| Symptom | Cause |
|---|---|
| Vanish soon after marking | Both switches are in “don’t write,” and no Canvas bound |
| Automation on but nothing written | No usable Markdown / Canvas open; insert failed |
| Written but no echo | Inserted content lacks backlink; reader cannot echo from it |
| Used to exist, then gone | Source note deleted, moved out of vault, or path broken |

### Why is the sidebar Excerpts list empty?

The sidebar only aggregates vault excerpts it can index. Empty usually means nothing succeeded in writing—check destinations in the table above, not “the reader forgot.”

### I only want per-book auto notes—do I need Automation?

No. Keep the first switch on and Automation off—that is the default.

---

Previous: Er-01d Bookshelf playlists · Next: Er-02b Highlights, thoughts, and styles
