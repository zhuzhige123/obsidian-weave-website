# Er-01a Install and open the bookshelf

## Overview

### What is Weave Reader?

Weave Reader is the reader in the Obsidian Weave plugin series. Inside Obsidian it opens EPUB, TXT, FB2 / FBZ, MOBI, AZW3, CBZ, and PDF, and uses **My Bookshelf** for import, covers, progress, and reading status. It works alone; with Weave Review installed it connects to card creation, Incremental Reading, and AI.

### Why start with a bookshelf?

The bookshelf holds books you are reading or need to deep-read. Each title is added by your explicit check—it never scans the whole vault onto the shelf. That is intentional; reasons are in Er-00a. After a successful add, cover, title, and progress appear on the shelf; reading, excerpting, and resume all start from here.

### Which formats are supported?

Book files must already live in the current vault. Format decides who renders the body:

| Format | How it opens |
|---|---|
| EPUB | Reader’s own UI |
| TXT | Reader’s own UI; chapters by paragraph for TOC jumps |
| FB2 / FBZ | Reader’s own UI |
| MOBI | Reader’s own UI |
| AZW3 | Reader’s own UI |
| CBZ | Reader’s own UI |
| PDF | Appears on the shelf, but Obsidian’s built-in PDF viewer opens the body—not the reader’s own layout |

## Install

#### Example 1: Community plugins (recommended)

1. Open Obsidian Settings → Community plugins → Browse.
2. Search Weave Reader, install and enable.
3. After enable, a bookshelf icon appears in the left ribbon; click it to open **My Bookshelf**.

#### Example 2: Manual install

Use when the community market is temporarily unreachable.

1. Download a release whose version matches `manifest.json`, and get `main.js`, `manifest.json`, and `styles.css`.
2. Copy all three into the vault folder `.obsidian/plugins/weave-epub-reader/`.
3. Restart Obsidian and enable Weave Reader under Settings → Community plugins.

Note: for manual install the three files must share one plugin folder and matching versions.

Command palette **My Bookshelf** is equivalent to clicking the bookshelf icon.

## Add books to the shelf

The first open is usually empty, with a prompt that there are no books or comics yet—you can scan vault files and add them. Three ways to add:

| Method | Path | When |
|---|---|---|
| Scan vault | Empty-state **Scan vault to add books**, or menu **Scan vault books and comics**, then check results | Books already in the vault |
| Import from outside | Bookshelf menu **Import books from outside vault**; system file picker; plugin copies into the vault and adds to the shelf; multi-select OK | Books still in Downloads or other outside folders |
| From an already open file | Open a supported file in the file explorer, then open it with the reader | Temporary look at one title |

Items already on the shelf show as added in scan results. Titles always join by your check—never a full-vault dump onto the shelf.

First open may show an onboarding page covering multi-format reading, bookshelf views, layout, excerpt backlinks, plus site and tutorial links.

## Bookshelf display modes

Default is **Follow location**; switch in the bookshelf menu or settings.

| Mode | Form | Tier |
|---|---|---|
| Follow location | Sidebar uses reading calendar; main content opens bookshelf home | Basic |
| Reading calendar | Timeline grouped by month (e.g. “September”) for reading footprints | Basic |
| Detail cards | Cover, metadata chips, and reading progress together | Basic |
| Banner cards | Horizontal cover banners with status and progress | Premium |
| Cover only | Pure cover wall—less info, more browsing | Premium |

Sidebar and main content suit different widths. **Follow location** picks a better form for where you are, without leaving the home shell.

## Content-area bookshelf home

Putting the shelf in the main content area opens bookshelf home, not a narrow list.

- Top bar switches **Bookshelf / Notes / Stats** (mobile may use top dots).
- **Bookshelf page**: status, sort, filter, playlist shortcuts; bottom bar is recent reading. Display mode only switches card / calendar styles inside home.
- **Notes page**: whole-shelf excerpt timeline entry (Premium; prompts if locked).
- **Stats page**: favorite books, reading profile, completion footprints, yearly heatmaps, and similar summaries (Premium; may be time-limited).
- Optional top **Continue reading** info card or bookshelf activity heat calendar (Premium; heat and info card are usually mutually exclusive).

The sidebar suits a reading calendar for quick find; for stats and whole-shelf note trails, drag the shelf into the main content area. Thematic grouping of many books: Er-01d.

## Open a book

| Scenario | Action |
|---|---|
| Normal reading | Click title or cover |
| Side-by-side comparison | Book menu **Open in new tab** |
| Already viewing a supported vault book | Command palette **Open Weave Reader** |

## Common book-menu actions

| Item | Behavior |
|---|---|
| View full book info | Author, word count, chapter count, etc. |
| Rename | Syncs for shelf, reader tab, and bookmark notes |
| Mark finished / undo | Status only; does not change resume-anchor rules |
| Custom book cover | Pick a vault image, or restore the built-in cover |
| Remove from bookshelf | Leaves the shelf only; does not delete vault files |
| Delete book file | Deletes the vault book file; excerpt notes stay in their Markdown (etc.) |

## Search and filter

Use the top search when you have many books.

- Type title keywords directly.
- Property prefixes such as `status:`, `author:`, `created:`.
- Reading status values: Not started, Reading, Finished.

## Relation to Weave Review

The reader alone covers reading, shelf, and basic excerpts.

| Combo | Capability |
|---|---|
| Reader only | Read, manage shelf, write excerpts to Markdown / Canvas |
| Plus Weave Review | Card review, Incremental Reading, AI menus; write excerpts into decks |
| Weave Review already activated | Reader Premium inherits license—no separate activation code |

Inheritance details: Er-04d.

## FAQ

**What if the source book file is moved or deleted?**

Refreshing the shelf clears stale records and may prompt that items were removed from the shelf. Excerpt notes are unaffected and stay in their Markdown (etc.).

**Difference between “Remove from bookshelf” and “Delete book file”?**

The former only removes from the shelf; vault files stay. The latter deletes the vault book file. Neither deletes excerpt notes already written.

**Why isn’t PDF the reader UI?**

PDF appears on the shelf, but the body is rendered by Obsidian’s built-in PDF viewer. Special position handling: Er-01c.

---

Previous: Er-00a Design considerations · Next: Er-01b Reader UI and reading modes
