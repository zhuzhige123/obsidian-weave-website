## Used together, the three Weave plugins form one loop: collect → read → make cards → quiz.

This page starts from Incremental Reading and shows how it connects to the rest of the Weave family, Obsidian built-ins, and common community plugins. For the install matrix, see `Ir-03c 与 Weave 系列的关系`.

### The main story: enqueue first, deepen later
While browsing notes, turn an important passage into a traced link, choose `Add to incremental reading`, then keep reading. You do not have to finish it on the spot.

When you open the incremental reading calendar and today’s list, points are already ordered by schedule and priority. Open the top items, jump back to the source, and focus on that block.

When you are done, mark progress, set the next appearance, or archive, then continue. Markdown points with a `#^blockId` can also move segment by segment in the premium paragraph reading workbench. See `Ir-02d 段落阅读工作台`.

If a passage is worth remembering long-term, open Weave Review and create cards (manual or AI). Cards made after a second, deeper pass are often better. Quizzes stay on the Deck side: Incremental Reading owns **when to read again**; Deck owns **how to remember and check**.

### Where each plugin sits
| Stage | Primary home |
|-------|----------------|
| Collect reading material | Clipping, RSS, import, folder subscription, “Add as reading point” entries |
| Read and resume | IR calendar + source; optional paragraph workbench |
| Memory cards | Weave Review |
| Quizzes | Weave Review exam groups and related tools |

Install IR alone for the queue. Add Weave Reader for in-vault book resume. Add Weave Review for cards and review. Install all three for the full loop.

### Collaboration inside Weave
#### Weave Review
1. Open a point from the calendar, finish a deep pass, then create cards from the same selection.
2. Prefer cards with source links (such as `we_source`) so review can jump back.
3. Do not treat Deck FSRS as IR scheduling. See `Ir-00a 设计理念`.

#### Weave Reader
1. Use the reader selection toolbar or chapter menu → `Add to incremental reading`. Highlights alone do not become reading points.
2. Calendar resume opens the reader at the book anchor (for example EPUB CFI / chapter).
3. Long books can also be split via IR import (premium) and resumed in the reader. See `Er-04c` on the Reader tab.

### Entries on Obsidian built-in surfaces
1. **Canvas**: node menu → `Add to incremental reading`, or paste `[[board.canvas#^nodeId]]`.
2. **Official web viewer**: menu / selection → `Add to incremental reading`, or paste `https://…`.
3. **While reading Markdown**: create a point from the current selection, or capture Current location (block / line).
4. **Clipper Markdown in a folder**: turn on `Subscribe clip folder` (premium), or use `Add link` for a single note.

Details: `Ir-01b 添加阅读点`, `Ir-02c 来源与续读`.

### Community plugins and external flows
#### RSS → folder subscription
Many RSS plugins save items as vault Markdown. Point a subscription folder at that directory, bind a topic, and choose Add to today or Schedule normally. New clips enter the queue instead of sitting unread. See `Ir-01c 材料导入与订阅`.

#### PDF++
Paste precise selection / bookmark links into `Add link`, or import chapters from an outline (premium). Resume depends on PDF and PDF++ anchors.

#### Video Extended (and similar timestamp links)
Timestamp links from video notes can also become reading points via `Add link`. Opening returns to the note; the related plugin resolves the timestamp. Follow Video Extended docs for syntax.

#### Excalidraw
Add a drawing or related block link as a reading point to schedule “revisit this map later.”

### A recommended day
1. While browsing, clipping, or taking notes: `Add reading point` for important spots. No need to deep-read immediately.
2. Open the `incremental reading calendar`: open, resume, focus. Markdown blocks can also use the paragraph workbench (premium).
3. Worth remembering: create cards in Weave Review; need a check: use exam groups.
4. Mark progress, or reschedule / archive, then continue.
5. Capture EPUB, PDF, Canvas, web, video timestamps, and Excalidraw by type. Everything lands on the same calendar.
