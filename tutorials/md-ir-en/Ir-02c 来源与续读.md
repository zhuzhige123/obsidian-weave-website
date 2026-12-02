## Each reading point stores a stable resume link and source type.

Opening from the calendar routes back to the source and aims for the place you captured.

### Resume principles
1. Prefer locators at capture time: block ID, page selection, node ID, CFI, and similar.
2. Resume depends on matching capabilities or companion plugins.
3. Moving or renaming sources can show “source missing.” Fix the link or recreate the point.

### Obsidian Markdown
**Add:** block refs `[[Note#^blockId]]`, line anchors, or Current location / selection shortcuts.  
**Resume:** open the note and scroll to the block or line, with a brief highlight when needed.

You can enable `Markdown focus reading` (free) in settings to dim surroundings by block. Points with `#^blockId` may also open in the paragraph workbench by default (premium). See `Ir-02d 段落阅读工作台`.

### PDF (PDF++)
**Add:** paste PDF++ selection / bookmark links, or import chapters from outline (premium).  
**Resume:** open the PDF and resolve page + selection anchors.

Precise selections work best with PDF++. These points do not open the paragraph workbench by default.

### Canvas nodes
**Add:** Canvas node menu, or paste `[[board.canvas#^nodeId]]`.  
**Resume:** open the board and highlight by node ID.

Uses built-in Canvas. Does not open the paragraph workbench by default.

### Web (Obsidian web viewer)
**Add:** Web Viewer `Add to incremental reading`, or paste `https://…`; usually creates a reading-note carrier.  
**Resume:** open the URL in Obsidian’s browser.

Does not open the paragraph workbench by default.

### Weave Reader
**Add:** selection → `Add to incremental reading` in the reader, or paste a book locator (for example EPUB). **Highlights alone do not become reading points.**  
**Resume:** `obsidian://weave-epub-reader` opens the book at the saved anchor (for example CFI / chapter). The plugin id is kept for compatibility.

Requires Weave Reader. Does not open the paragraph workbench by default.

### Associated notes (premium)
Entry: reading-point context menu → `Associated notes`.

- PDF / EPUB: curated associations
- Markdown / web: browse outbound links from the source note

Without activation, the entry may hide or show locked.
