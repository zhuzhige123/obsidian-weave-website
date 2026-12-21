# Er-04b Reader settings and data sync

## Overview

### What do settings cover?

Settings cover UI language, default bookshelf display, progress auto-save, book data directory, and export template directory. Open from the bookshelf toolbar **Settings**, or Obsidian settings → Weave Reader. Common tabs: Basic, Vocabulary, License, About. **About** shows version, formats, platform, and contact info.

### What is the core sync rule?

Separate **books and notes in the vault** from **plugin cache**—sync the former; skip the latter. Excerpts, book-info notes, and book files live in the vault; reading cache and indexes can stay local per device.

### Where does book data live?

Progress, bookmarks, shelf membership, and ratings default to **book-info Markdown** under the book data folder (one note per book; stable id in frontmatter). Covers live under `covers/`. Identity is the frontmatter id, never the filename—rename freely after migration.

## Interface language

Default is **Follow Obsidian**. You can also pick Simplified Chinese, Traditional Chinese, English, Japanese, Korean, Russian, German, Spanish, French, Arabic, and more. After specifying a language, the plugin UI may not follow Obsidian’s language change.

## Default bookshelf display

**Default display mode** matches bookshelf menu modes: follow location, reading calendar, detail cards; banner cards and covers-only need premium (Er-01a).

## Auto-save reading position

- Toggle **Auto-save reading position**.
- Set how many continuous pages trigger a write.
- Closing or switching books still saves last position (Er-01c).
- Why every jump is not treated as resume: Er-00a.

## Auto-write book excerpt notes on highlight

On by default.

| State | Result |
|---|---|
| On | With top **Auto insert** off, highlights create/append a per-book Markdown excerpt |
| Off | No auto per-book note; top **Auto insert** and Canvas are unaffected |

Workflow: Er-02a.

## Book data directory and one Markdown per book

When changing the directory: migrate existing notes and covers; skip destination conflicts; new path cannot be a child or parent of the current path.

### JSON → Markdown migration

Older builds kept progress in hidden-folder JSON (or early `data_*.md`) that some sync tools miss.

1. In settings, enable detect-on-startup or run **Detect and migrate book data**.
2. Choose copy-only, or migrate-delete (remove sources only after a successful write).
3. Older auto-created excerpt notes can merge into the matching book-info note; hand-written notes / Canvas stay untouched.
4. Identity is the frontmatter id, never the filename—rename freely after migration.

**Repair misplaced excerpts** moves EPUB callouts that landed on the wrong book-info note (wording follows settings).

## Export template directory

Chooses which folder export templates load from. If changing fails, move files manually (Er-04a).

## What should sync?

**Sync with the vault**

1. Original book files (epub, pdf, …), including copies imported into the vault.
2. Markdown excerpts (including auto per-book notes), book-info Markdown, Canvas, Weave Review decks.
3. Book-info notes and `covers/` under the book data directory.

**Usually skip across devices**

1. Reading cache and indexes.
2. Other local state under the plugin directory.
3. Do not sync the whole `.obsidian/plugins/weave-epub-reader/` folder as “notes.”

On a new machine, confirm books and notes exist before opening the bookshelf.

## Two diagnostic toggles

| Toggle | Default | Notes |
|---|---|---|
| Show premium feature preview | On | Locked premium entries with explanations; turn off for less clutter |
| Development / diagnostics | Off | Keep off for everyday reading |

## FAQ

**Progress missing on a new device?**

Confirm book-info notes under the book data directory synced with the vault; older JSON may have been missed by some sync tools—migrate to one Markdown per book as above.

**Cannot pick a new directory?**

New path cannot be a child or parent of the current path; conflicting destination files are skipped.

**Excerpts landed on the wrong book note?**

Use **Repair misplaced excerpts** to move EPUB callouts back to the correct book-info note.

---

Previous: Er-04a Export notes and templates · Next: Er-04c Weave Review cards, Incremental Reading, and AI
