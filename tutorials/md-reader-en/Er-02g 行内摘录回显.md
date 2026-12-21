# Er-02g Inline excerpt echo

## Overview

### What is inline excerpt echo?

Callout blocks suit full excerpts, but nest poorly in deep lists. Inline excerpts put **excerpt text + color emoji + source link** on ordinary list lines and still echo highlights in the body—good for “chapter → excerpt → thought” outlines.

### How do they share work with callouts?

| Form | Structure | Best for |
|---|---|---|
| Callout `[!EPUB]` | callout | Full excerpts, line styles, thought split (Er-02a, Er-02b) |
| Inline excerpt | `-` / `1.` list lines | Outlines and nested notes |

You can mix both in one book; when both cover the same place, callouts win for echo.

Inline excerpts do not parse `---div---` thought zones. Put thoughts on a nested list line, or use a callout.

### What echoes?

The reader only paints **color-marked excerpts** into the body, so casual reference links are not flooded with color.

| Condition | Result |
|---|---|
| Color emoji sits immediately before a source link that carries book location (e.g. `cfi=`) | Echoes |
| Source link only, no color emoji | No echo—treated as a plain reference |
| A lone 🔴, or a link to a normal web page | No echo |

**Inline excerpt echo** is on by default; turning it off stops inline echo only—callouts are unchanged (Er-04b).

## Recommended writing

Excerpt text first; color emoji tight against the link; nest under chapter headings.

#### Example 1: List line + color emoji + page link

```note
## Letter to the Class, Art Students League of New York
- I carefully planned my own death. … 🔴 [P6](obsidian://…)
- The artist intends before the brush … 🔴 [P11](obsidian://…)
- Wherever the brush lands … 🟣 [P12](obsidian://…)
```

#### Example 2: Obsidian colored highlight syntax

You can also use Obsidian’s colored highlight syntax, with the link immediately after:

```note
- ==🟣The flavor of a face or a landscape vanishes in a moment…== [P13](obsidian://…)
```

### Color emoji map

Colors match the reader’s five highlight colors:

| emoji | Highlight |
|---|---|
| 🟡 / 🟠 | Yellow |
| 🟢 | Green |
| 🔵 | Blue |
| 🔴 | Red |
| 🟣 | Purple |

## One-tap Insert

With Automation on, color dots still write callouts; **Insert** writes the current note using the **Selection copy format**.

1. Open the target Markdown; place the cursor on a list line.
2. Enable top-bar **Automation** in the reader.
3. Set **Selection copy format** to **Text + MD link** (or **Text + page link**).
4. Select body text; tap toolbar **Insert**.
5. The note gets text + link with a color emoji (default yellow 🟡). You can change the emoji before the link; after save it echoes in that color.

With Automation off, **Copy** only fills the clipboard (no color emoji by default). If **Highlights auto-write to book excerpt note** is on, the highlight still lands in the per-book excerpt md and echoes—but **inline emoji-link echo still needs this section’s format**. For inline echo, paste then add an emoji before the link, or use Insert above.

## Troubleshooting

### Echo missing?

Check in order:

1. Is **Inline excerpt echo** enabled?
2. Is there a color emoji before the link, and is it a reader-generated source link?
3. Is the content saved into a vault file—not only the clipboard?
4. Close and reopen the reader; if still missing, **Rebuild highlight index** in settings.
5. Bidirectional jump / precise positioning: Er-02d.

---

Previous: Er-02f Screenshot excerpts · Next: Er-02h Side highlight markers and hover preview
