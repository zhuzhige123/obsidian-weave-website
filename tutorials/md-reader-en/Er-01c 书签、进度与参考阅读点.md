# Er-01c Bookmarks, progress, and resume pins

## Overview

### What is the reading-position system?

The reader remembers where you left off and also lets you pin positions manually. Four mechanisms serve different jobs and do not replace each other:

| Mechanism | What it pins | Typical use |
|---|---|---|
| Auto last position (local cache) | Where you actually stopped before switching / closing | Reopen where you were reading |
| Bookshelf progress | Overall progress for that book | Progress ring / continue-reading info on shelf cards |
| Current-page bookmarks | This page / this spot; many allowed | Several marks in one chapter |
| Paragraph-level resume pin | The paragraph of selected text; one at a time | Exact return to a sentence; not overwritten by lookup |

### Why separate “progress” from “last viewed”?

Output-oriented reading jumps back into the book from backlinks often. Treating every jump as resume would rewrite the real resume point again and again. The reader therefore treats **reading-progress position** and **last-viewed position** as two objects—rationale in Er-00a.

### Where is reading progress stored?

Each book has one **book-info Markdown** (frontmatter with a stable `id`; identity is not the filename). Progress, bookmarks, shelf membership, ratings, and similar live in that file and can sync with the vault; cover cache is under `covers/`.

- Closing the reader or switching books saves related position info.
- The shelf shows progress percent and continue-reading hints.
- Older builds used a hidden `library-state.json` or `data_*.md`; settings can detect and migrate to one MD per book (Er-04b). Excerpts stay in their original Markdown / Canvas and are unaffected.

### How do the two “autos” differ?

Do not conflate them:

1. **Auto last position (local cache)**: reopen after switching books returns to where you actually stopped; separate from the manual resume pin and shelf progress.
2. **Setting “Auto-record reading position”**: serves **continuous forward reading**—writes position after reaching a set page count; does not treat every backlink jump as resume.

If you care more about “not overwritten by lookup,” prefer the paragraph-level resume pin—rationale in Er-00a.

## Current-page bookmarks

Bookmarks pin “this page / this spot”; a book can hold many.

1. Click top **Add current-page bookmark**, or the matching menu item. Success prompts; if the page already has one, you are told it exists.
2. Sidebar bookmark list can jump to an entry or delete it.
3. Empty list prompt: tap the top bookmark button to save the current position.

## Paragraph-level resume

Usually only **one** resume anchor at a time, with paragraph-precise location after selecting text.

| Action | Result |
|---|---|
| Select sentence / paragraph → selection bar **Pin as resume** | Pins an exact anchor (most precise) |
| No selection; record current position from toolbar | Records current position; less precise than selection pin |
| **Jump to resume position** | Returns to the anchor immediately |
| Reopen this book | Tries to locate that paragraph and briefly highlight |
| **Clear resume position** | Removes the anchor |

Rules:

- Continuous page turns and backlink lookup **do not** rewrite the pin; to update, select text and pin again.
- Top may show a badge or sticker; with the progress scale on, a resume thumbtack also appears on the scale (Er-03i).
- The paragraph pin solves “return to this sentence”; last browse position saved on close is a different object. The latter may still update on close / switch; the former protects the resume sentence you pinned by hand.

## Scenario examples

#### Example 1: Check a sentence earlier, then return

First select the current sentence and **Pin as resume**, then flip away to check; when back, **Jump to resume position** returns to the exact sentence.

#### Example 2: Several spots in one chapter

Add current-page bookmarks for each spot; jump from the sidebar list.

#### Example 3: Only linear reading forward

Rely on save-on-close, or enable continuous-reading auto-save in settings; still pin paragraphs at important breaks.

### Which of the four for which goal?

| Goal | Choice |
|---|---|
| Exact return to a sentence | Select text and pin paragraph-level resume; shelf **Continue reading** also tries that pin |
| Several spots in this chapter | Current-page bookmarks; jump from the sidebar list |
| Check a sentence earlier, then return | Pin resume first, then flip away |
| Only linear reading forward | Save-on-close or continuous-reading auto-save; still pin paragraphs at important breaks |
| Finished the whole book | Mark finished; bookmarks and resume anchors are not auto-cleared |

## PDF special case

PDF is on the shelf, but the body opens in Obsidian’s built-in viewer, so position recording needs an explicit trigger.

1. Open that PDF first.
2. In the book menu choose **Remember current position**, or run **Remember PDF reading position** (trust the command palette name).
3. Success prompts page number and progress percent.

Running without the PDF open prompts you to open the file first.

## Common prompts

| Prompt | Meaning / action |
|---|---|
| No resume position pinned yet | Select text and pin before jumping |
| Current page already has a bookmark | No need to add again on the same page |
| Bookmark missing or deleted | List refreshed; add again |
| Removed from shelf | Source file lost; excerpt notes still in their Markdown (etc.) |

---

Previous: Er-01b Reader UI and reading modes · Next: Er-01d Bookshelf playlists
