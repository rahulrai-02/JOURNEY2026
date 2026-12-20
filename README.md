# 2026 — The Journey

An interactive, editorial annual journey timeline (`January 2026 – December 2026`) built with pure **HTML5, CSS3, Vanilla JavaScript, and SVG**. Zero external dependencies, zero build steps, and 100% offline-capable.

## Quick Start

Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari). No local server, Node.js, or internet connection is required.

## Project Structure

```text
2026-year-journey/
├── index.html              # Semantic HTML structure (Hero, Road Timeline, Summary, Detail Modal, Bottom Nav)
├── README.md               # Documentation & editing guide
├── css/
│   ├── style.css           # Design tokens, typography, hero, summary & editorial detail modal
│   ├── timeline.css        # Winding-road viewport, SVG road styling, milestone pins & info blocks
│   ├── animations.css      # Road drawing, sequential milestone entrance, transitions & reduced-motion
│   └── responsive.css      # Tablet adjustments & compact vertical winding-road layout for mobile
├── js/
│   ├── timeline-data.js    # Central editable data file (milestones, summary metrics, metadata)
│   ├── timeline.js         # Dynamic SVG S-road generator, milestone positioning & icon library
│   ├── interactions.js     # Drag/touch inertia panning, month nav, detail chapter view & summary filtering
│   └── main.js             # Application bootstrap & scroll choreography
└── assets/
    ├── images/             # Local SVG illustrations & project visuals
    └── icons/              # Local SVG brand/favicon assets
```

## Replacing Sample Data

All content is driven by `js/timeline-data.js`:

1. **Milestones**: Add, edit, remove, or reorder objects inside `TIMELINE_DATA.milestones`.
   - Multiple milestones in the same month are supported automatically.
   - Set `featured: true` on key milestones to give them greater visual prominence.
   - Set `images` to an array of `{ src: "assets/images/...", caption: "..." }` or strings `"assets/images/..."`.
2. **Annual Summary**: Edit `TIMELINE_DATA.summaryMetrics` to update numbers, labels, or filter targets.
3. **Icons**: Supported icon names include `compass`, `code`, `layers`, `users`, `sparkles`, `globe`, `cpu`, `book`, `award`, `rocket`, `palette`, `terminal`, `chart`, and `shield`.
