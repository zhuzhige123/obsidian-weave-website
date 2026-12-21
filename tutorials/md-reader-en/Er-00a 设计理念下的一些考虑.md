# Er-00a Design considerations

## Overview

### What does this article explain?

Weave Reader’s defaults include a set of deliberate trade-offs: capabilities that are standard in standalone readers are intentionally left out of the default path here. This article explains those choices one by one. When a “missing” capability looks like a defect, read this article fully before deciding whether an external tool should take over.

### What is an output-oriented reader?

In Obsidian, finishing a book is rarely the end—producing reusable content is. Weave Reader’s default path is therefore:

**Read → excerpt → land in vault files → cross-link with Markdown, Canvas, Excalidraw, and Weave Review.**

Any design that weakens this path stays out of default behavior, even when it is table stakes in other standalone readers.

### Why these “won’t do” choices?

They protect different things:

- They protect your choice. The bookshelf holds books you are reading or deep-reading; it needs an explicit selection, not a full-vault scan.
- They protect your resume point. Frequent backlink jumps would overwrite the real resume position, so automatic recording is not the default.
- They protect reading rhythm. Auto-parse, summarize, and chat-style assist usually interrupt deep thinking, so AI is not built in.
- They protect honest data. Looking things up and writing notes would be wrongly counted as reading time, so there is no wall-clock duration dashboard.

## Six trade-offs at a glance

| Topic | Conclusion | Judgment |
|---|---|---|
| Bookshelf source | User adds manually; no full-vault scan | The shelf holds books you are reading or deep-reading; it needs an explicit choice |
| Reading position | Automatic recording is not the default | Frequent backlink jumps would overwrite the real resume point |
| Resume anchor | Paragraph-level “resume reading” first; current-page bookmarks second | Matches “dog-ear” vs “bookmark” on a physical book |
| Excerpt destination | Default per-book excerpt note, while keeping free destinations | First highlight can land somewhere without locking the workflow |
| AI | Not built in; API and selection entry points only | Auto-parse interrupts reading rhythm |
| Reading duration | No dashboard; pomodoro and remaining time only | Lookup and note-writing would inflate wall-clock reading time |

## Trade-offs in detail

### Why doesn’t the bookshelf auto-scan the vault?

Books on the shelf are ones you need to read or deep-read—you choose them. There are only three ways to add, and each needs a check action:

- Scan the vault, then check items;
- Import files from outside the vault;
- Open a supported format in the file explorer, then hand it to the reader.

If you need a “library catalog” of the whole vault, use official Bases or another plugin’s database: store attachment paths or book links in the vault, and let this reader open them by default. **The bookshelf and a catalog serve different purposes**; conflating them weakens both.

### Why isn’t automatic position recording the default?

With this plugin in Obsidian you tend to produce content, and you often jump back into the book from excerpt notes to check the original. If every jump became the “last reading position,” the resume point would be rewritten again and again. **Reading-progress position and last-viewed position must not be mixed.**

A better match to a physical book is to pin a resume spot deliberately:

| Scenario | Means |
|---|---|
| Return exactly to a passage | Select the paragraph and pin an anchor; reopen locates and briefly highlights |
| Several marks in one chapter | Current-page bookmarks |
| Linear reading with little fuss | In settings, enable “auto-save after continuous reading reaches N pages” |

The third option serves steady forward reading—not treating lookup jumps as resume. See Er-01c.

### Why default to per-book md, yet keep free destinations?

Conventional readers often offer only a built-in highlight library. Obsidian users need both ends: a highlight that immediately becomes a linkable note, and the freedom to write excerpts into any article, Canvas, or deck.

So the paths split into three, without excluding each other:

1. **Highlights auto-write into the book’s excerpt note** (settings item, on by default). With top **Automation** off, body highlights create or append an excerpt Markdown named after the book in Obsidian’s default new-note folder, with book backlinks and body echo. Good for “highlight first, organize later.”
2. **Top Automation**. When on, highlights prefer the cursor in the open Markdown, or a bound Canvas—excerpts in your chosen workflow. Good for writing into a specific note while reading.
3. **Fully free destinations**. Any md, multi-file reading notes, mind-map Canvas; the reader aggregates scattered excerpts and echoes them in the original. If you do not want auto-created notes, turn off item 1 in settings.

Free destinations did not go away. Defaulting to per-book notes only fills in “the first highlight can land somewhere.” See Er-02a.

### Why no built-in AI?

The goal is a clean, immersive reading environment, fluid interaction, and comfortable text editing. Auto-parse, summarize, and chat-style assist usually break rhythm, scatter focus, and interrupt deep thinking while reading.

When you need AI, three paths stay out of the body:

| Path | Use |
|---|---|
| Copy content | Hand to any external tool |
| Export current chapter as MD | When you need whole-chapter context |
| Public API for chapter content and excerpt notes | Collaborate with other AI-capable plugins for custom automation |

The reader’s API is designed for that.

### Why no reading-duration dashboard?

Conventional readers assume smooth, continuous reading and treat wall-clock cumulative time as the main metric. In Obsidian, pausing to write a note, or jumping back from a backlink to check a sentence and leaving again, is normal. Counting every stay as “how long you read” mixes lookup, note-writing, and real focused reading.

Alternatives are enough:

| Need | Capability |
|---|---|
| Focus rhythm | Pomodoro focus timer (accumulates real reading time), Er-03f |
| How long for this chapter / book | Remaining reading time sticker, Er-03g |
| Footprint review | Content-area bookshelf home **Stats** and activity heat |
| Richer metrics | Dataview or official Bases |

### Why no built-in audiobook or RSS?

**Audiobook / full-text TTS** does not fit the “read → excerpt → note” main path: highlighting and writing thoughts while listening rarely mesh with selection and backlinks; shipping a TTS stack also pulls the reader toward a media player, away from focused body text and output. When needed, use system selection speech, export chapters as Markdown, or hand content to other TTS / audiobook plugins via the public API.

**RSS** is about intake and subscription management—another product line from “open a book, immerse, write excerpts.” Stuffing feeds, unread queues, and push refresh into the reader dilutes the shelf and body experience, and is hard to do better than mature RSS tools. To read subscriptions in Obsidian, prefer dedicated plugins such as qiaomu AI RSS; for material you will deep-read, import into this reader or connect Incremental Reading.

## Deliberately not built-in

The boundary stays focused reading and excerpting; extension goes to better-suited tools.

| Capability | Hand off to |
|---|---|
| Built-in dictionary | Finger and similar lookup plugins |
| Deep PDF annotation | Obsidian’s built-in viewer or PDF++ (the shelf can still list PDFs) |
| Separate skins and background colors | Obsidian themes and CSS snippets |
| Duration and reading dashboards | Dataview, official Bases |
| Audiobook / TTS | System speech, third-party TTS plugins (via API) |
| RSS | qiaomu AI RSS and similar |

The extension surface stays open: public API, Markdown export, collaboration with Canvas / Excalidraw / Weave Review / Incremental Reading. Re-implementing what the ecosystem already does—and often does better—is not the direction.

---

Previous: 00-Reader tutorial guide · Next: Er-01a Install and open the bookshelf
