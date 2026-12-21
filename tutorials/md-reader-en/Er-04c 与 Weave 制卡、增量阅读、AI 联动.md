# Er-04c Weave Review cards, Incremental Reading, and AI

## Overview

### What is Weave-family collaboration?

The reader finishes books and keeps excerpts. Spaced-repetition cards, Incremental Reading schedules, and AI splitting are handled by other Weave-family plugins. These integrations do not consume the reader’s own premium license slot, but require the matching plugins.

### Three collaboration paths

| Goal | Action | Host |
|---|---|---|
| Excerpt → card | Select text → toolbar **Create card** → Weave Review card flow | Weave Review |
| Chapter → queue | TOC chapter menu **Add to Incremental Reading** | Incremental Reading plugin |
| Selection → model | Help / tools: selection search, AI panel | Weave Review split config + your API key |

### How do the links behave?

- Saved cards can carry reader traces for jump-back from study UI.
- Successful Incremental Reading push puts the chapter into IR tasks—not just a bookmark; missing host prompts and writes nothing.
- Custom AI splitting needs Weave Review split features configured; otherwise you are told nothing is configured.
- AI sends selections to third-party models you configure—do not send private text.
- Reader AI entries are not blocked by reader premium alone; without Weave Review and keys, the panel cannot help.

## Vocabulary

Add selections to the vocabulary deck and body marks: Er-03b. List management and review stay in Weave Review.

## Note Definitions glossary

Dotted body marks, click popovers, and add-card from selection: Er-04e. Free collaboration; requires that plugin.

## TODO My Day

If TODO is installed and enabled:

1. Bookshelf context menu **Pin / Unpin to My Day** (up to 2 books).
2. Entry is hidden when TODO is not detected.
3. Official API can list pins and open continue-reading; update the TODO plugin so My Day shows book cards.

## Page Preview / Hover Editor

Hover-previewing excerpt sources from badges and side ticks: Er-02h. Hover Editor is recommended for editable floating previews.

## How licensing works

| Item | Billing |
|---|---|
| Reader premium (timeline, precise backlinks, reading ruler, playlists, side markers, vault wikilinks, …) | Reader code, or inherit activated Weave Review; some features have a 3-day trial |
| Cards / Incremental Reading / AI | Do not deduct reader premium slots; each host’s rules still apply; reader AI shortcuts are listed as premium and need Weave Review AI |
| Note Definitions / Finger / TODO pin | Free on the reader side; depend on those plugins |
| Reader only, no Weave Review | Card / AI entries lack a host |

## Recommended combinations

| Need | Stack |
|---|---|
| Read and note only | Reader + Markdown / Canvas |
| Spaced review | Reader + Weave Review |
| Long books chapter by chapter | Reader + Incremental Reading |
| In-vault glossary | Reader + Note Definitions (Er-04e) |
| Today’s reading queue | Reader + TODO My Day |
| Full loop | Install all—reader as entry, others as processors |

## FAQ

**Create card or AI panel unavailable?**

Missing host or config: cards need Weave Review; AI needs Weave Review split config plus your API key.

**Does a failed Incremental Reading push leave a half-written task?**

No. Missing install or service prompts unavailable and writes nothing.

**Do integrations consume reader premium slots?**

Cards, Incremental Reading, Note Definitions, and TODO pin do not; each plugin’s own requirements still apply.

---

Previous: Er-04b Settings and data sync · Next: Er-04d Premium, privacy, and FAQ
