# Columbia OpenAI Student Collective: Fall ’26 Wrapped

Designed and built by **Elizabeth Liu**. An interactive recap of the OpenAI Student Collective’s fall semester at Columbia, from the first build night to the campus showcase.

**[Open the live, remixable Wrapped](https://columbia-collective-fall-2026-wrapped.elizliu0.chatgpt.site/#cover)**

![The Fall ’26 Wrapped cover](assets/preview.png)

I wanted the recap to feel like flipping through a scrapbook, not clicking through a deck. Each slide has its own collage layout and color palette. The canvas transitions use objects from the events and projects instead of applying the same animation to every slide.

## Run it locally

No packages or build step. Open `index.html` in a browser, or run `python3 -m http.server 8000` from the repo and visit `http://localhost:8000`. Use the arrow keys or slide picker to navigate. Turn on **Fades only** for a quieter version; reduced-motion preferences are respected.

The original slide artwork is in `assets/`, and the 13 chapter soundtracks are in `music/`. Use the speaker button to turn on the music. Each slide has its own track, and transitions do not add sound effects.

| File | What’s inside |
| --- | --- |
| `index.html` | Deck shell and controls |
| `styles.css` | Full-screen layouts, collage styling, and responsive rules |
| `slides.js` | Slide copy, palettes, and collage placement |
| `deck.js` | Slide rendering, keyboard and touch navigation, and playback |
| `transitions.js` | Illustrated transitions drawn on canvas |
| `illustrations.js` | Slide decorations and SVG motifs |
