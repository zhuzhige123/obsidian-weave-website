# Er-02d Bidirectional tracing and body echo

## Overview

### What is bidirectional tracing?

Bidirectional tracing lets notes, Canvas, cards, and the original book jump to each other: click the book icon in a note to return to the sentence; click a highlight in the book to open the source note. Without Premium you can still read and do basic excerpts, but links may not land on the exact sentence.

### Where do backlinks come from?

After inserting excerpts into Markdown, Canvas, or a deck per Er-02a, entries carry book location info.

- The reader paints echo highlights in the body from that.
- Notes show a clickable book icon or link.
- Same excerpt: color changes and thoughts sync to echo when possible.

Plain copied text without backlink fields is ordinary scrap— the reader cannot jump or echo from it.

### How does bidirectional jump work?

Each direction has one path:

- **Book → note**: click a body highlight, choose jump to note on the toolbar, open the file that holds the excerpt.
- **Note → book**: click the book icon / deep link beside the excerpt, open the book and try to scroll to the sentence.

Precise location may prompt for Premium; without it you may only open the book, not land on the sentence.

## Book → note

1. Click a highlight in the body.
2. On the toolbar choose jump to note.
3. Obsidian opens the Markdown (etc.) that holds the excerpt and tries to scroll to the paragraph.

If one excerpt is cited in several places, a source list may appear—pick which note to open.

## Note → book

| Start | Behavior |
|---|---|
| Book icon / deep link beside an excerpt in a note | Opens the book and tries to scroll to the sentence |
| Backlink on a Canvas node | Same return to the book |
| Weave Review card (with reader backlink) | Jump back from the study UI |

Precise location may prompt for Premium; without it you may only open the book, not land on the sentence.

## Supported formats

Tracing covers formats the reader supports, including EPUB, MOBI, TXT, CBZ, and more.

- Internal location differs by format; usage is always “click the link to go back.”
- PDF opens in Obsidian’s built-in viewer; jump ability is not identical to EPUB.
- After a book file is moved or renamed, old links may break—re-excerpt or check paths.

Keeping book-file paths stable inside the vault makes tracing easier.

## Legacy link migration

If notes still use old long links with “full text embedded in the URL,” editing is painful.

1. Opening related notes may prompt to shorten EPUB backlinks.
2. Confirm to strip body parameters from the link and compress location info.
3. Quoted body text inside callouts is not rewritten.
4. You can defer migration and handle later.

Migration only changes link structure, not your thought text. Confirm notes are backed up or recoverable via sync before running.

## Troubleshooting

### Echo does not appear?

Check in order:

1. Confirm the excerpt was written to a vault file—not only the clipboard.
2. Confirm the book is still at the same path and the shelf opens the same title.
3. Close and reopen the reader so the index rescans.
4. Check whether the linked paragraph in the note was deleted by mistake.

### Link only opens the book, not the sentence?

Precise location is Premium; without it you may only open the book. Follow license prompts (Er-04d).

### Old links broken?

After a book file is moved or renamed, old links may break—re-excerpt or check paths; keep book-file paths stable in the vault.

---

Previous: Er-02c Excerpt summary and timeline · Next: Er-02e Canvas mind-map excerpts
