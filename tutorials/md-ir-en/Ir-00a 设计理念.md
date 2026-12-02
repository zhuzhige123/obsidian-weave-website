## Turn “read later” into a reading queue that actually moves.

Bookmarks and clip folders are great at saving things. They rarely answer: what should you open today? What about overdue items? How do you keep going after a long source is split into many pieces? And can you get back to the exact place you left?

Weave Incremental Reading stores each capture as a **reading point**, uses a **calendar** for daily rhythm, and keeps a **resume link** so you can jump back into the source. The goal is simple: keep the queue moving.

### Three design principles
1. **Decide on the calendar; read in the source:** The calendar picks the day, shows load, sets priority, records progress, and reschedules. Opening a reading point jumps to Markdown, PDF++, Canvas, the web, or Weave Reader. The daily path is queue + resume, not a second in-plugin reader.
2. **One primary capture path, many shortcuts:** For day-to-day adds, use calendar `Add link` (commands may say “Add reading target”). Use import for whole documents or book outlines. Use folder subscription for an ongoing clip inbox (premium).
3. **Incremental reading ≠ spaced repetition (FSRS):** This plugin owns what to read, when a point returns, and how to resume. Weave Review owns what to remember and when to review. Scheduling here means reading-point due dates, not FSRS.

### Why topics (`.irdeck`)
A topic groups reading points by plan and lives as a vault `.irdeck` file you can back up and sync. Open a topic to switch between topic view and the calendar. The topic chip on the month header filters All or one topic.

Keep names stable so one plan does not fragment across spellings.

### Free baseline and premium depth
The free loop is enough to finish the job: `calendar` + Markdown reading points + `Add link` + basic scheduling.

Continuous reading, bulk actions, calendar list options, PDF/EPUB bulk chapters, folder subscription, the paragraph reading workbench, load & deferral, timers, analytics, and associated notes are premium. Turn them on when you need them. They do not block the free loop.

### Do not treat these as the daily path
1. Legacy main reading view: removed; old entries redirect to the calendar.
2. Tag groups as a primary workflow: still being improved; prefer topics, priority, and basic scheduling.
3. FSRS as this plugin’s scheduler: that belongs to Weave Review.
4. The paragraph reading workbench as a calendar replacement: it is a premium deep-reading entry. Daily work still starts from the calendar.
