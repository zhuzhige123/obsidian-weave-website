# Er-04a Export notes and templates

## Overview

### What is note export?

The reader can export current-chapter body text, chapter excerpts, or whole-book highlights to Markdown—for archive, sharing, or continuing in another tool. Export templates control layout.

### Which of the four exports should I use?

| Goal | Menu item | Output | Tier |
|---|---|---|---|
| Current chapter body | Export current chapter as Markdown | Chapter body md for editing outside the reader | Basic |
| Current chapter with marks | Export current chapter as Markdown (highlights + annotation footnotes) | Body keeps highlights; annotations become footnotes | Premium (trial) |
| This chapter’s excerpts | Export current chapter excerpt notes as Markdown | Highlights and thoughts for this chapter only | Basic |
| Whole-book excerpts | Export this book’s highlight excerpts as Markdown | Highlights for the whole book | Premium |

The sidebar excerpt list also offers **Export selected excerpts** and **Export current filter results** (Er-02c).

### How do templates shape the file?

**Export note template** in settings defines layout: built-in presets can be edited, previewed, and set as default; export loads templates only from the **Export template directory**.

## Pack book for migration

Premium (3-day trial from first use): pack the current book for vault moves or backups.

1. Menu **Pack book for migration…**.
2. Options: export folder, include book copy, chapter body (highlights as footnotes) or excerpt-note summary, excerpt template.
3. Output splits into Content and Attachments; one MD or one MD per chapter.
4. Optional YAML properties (`title` / `book` / `author` / `we_source`); chapter source links on by default.

## Template management

- Built-in presets such as Template 1 / Template 2; edit, preview, set default.
- **Export template directory** chooses which folder holds template md files (Er-04b).
- Reader menu **This book’s note template** switches among templates.
- Preview compares variables (title, chapter, page, excerpt time, …); save shortcut follows the UI (often Ctrl+S).

## Common template fields

Export may include book info, author, publisher, reading progress, highlight color, thoughts, and citation format.

- Citation style may be inline, block quote, academic, etc.—per chosen template.
- When no page number exists, output may show **No page number**.
- Time fields depend on the excerpt timestamp toggle (Er-02b).

## FAQ

**Exported excerpts have no time?**

Time fields need **Excerpt timestamp** on (Er-02b); only newly inserted excerpts carry the time after enabling.

**Custom template does nothing?**

Confirm the template md sits in the **Export template directory**—export searches only there.

**How do I move a whole book’s materials to another vault?**

Use **Pack book for migration** with book copy and excerpt summary; book-info notes and sync scope are in Er-04b.

---

Previous: Er-03i Reading progress scale · Next: Er-04b Settings and data sync
