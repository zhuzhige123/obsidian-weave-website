## Use import and subscription when you need to split a whole source into many points, or keep a clip folder filling a topic automatically.

Neither replaces day-to-day `Add link`.

### When to import
Entry: calendar `More` → `Import reading materials`.

Good for: splitting long notes by headings, picking chapters from an outline, previewing before bulk confirm.  
Not ideal for: one web page or selection a day. Keep using `Add link` for that.

### Import steps
1. Choose files. One batch = one kind only: `md` / `pdf` / `epub`. No mixing.
2. PDF / EPUB first show an outline step. Tick the chapters to import.
3. Pick a split mode and parameters.
4. Preview the generated points, then confirm.

### Format boundaries
**Markdown (free)**  
Split by headings, blank lines, and related rules. Whole-file mode can reference or copy. The legacy import folder defaults under the plugin data folder `/ IR`. You do not need to drop files there daily.

**PDF / EPUB (premium)**  
Create bookmark-style points from an outline and keep chapter resume info. Book outline parsing needs Weave Reader. Precise PDF selections work best with PDF++.

### Folder subscription (premium)
Configure under `Settings` → `Weave Incremental Reading` → `General` → `Subscribe clip folder`.

Set the rule, folder, bound topic, and first-schedule mode.

To sync manually: calendar `More` → `Update subscription folders`, or use the matching command. Background sync also runs on plugin start and related file changes.

**First-schedule mode matters:**
1. `Add to today`: pin new items on today (no spread across the horizon).
2. `Schedule normally`: place due dates by horizon and load rules.

Subscription targets Markdown materials. Without premium activation, entries may hide or show locked.
