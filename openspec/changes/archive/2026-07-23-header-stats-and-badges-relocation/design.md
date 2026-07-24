## Context

To make Héctor's gamification statistics permanently visible during study, we will move them to the site's main sticky header. This change also cleans up the roadmap dashboard.

## Goals / Non-Goals

**Goals:**
- Move study streak, XP, and gold badges elements from `#aprendizaje-hub-screen` to the main site navigation `<header>`.
- Remove the `.user-stats-panel` element completely from `#aprendizaje-hub-screen`.
- Style the header stats bar as a compact, elegant indicator (`.header-user-stats-bar`).
- Ensure the header stats bar remains fully responsive and wraps neatly beneath the logo on mobile.

**Non-Goals:**
- Do not modify the JS logic of `saveProgress()` or badge rendering (which works perfectly by selecting elements by ID).

## Decisions

### 1. Direct ID Migration and Re-utilization
- **Rationale**: The Javascript progress system uses `document.getElementById` to update `user-streak`, `user-xp`, and `user-badges`. By transferring these identical IDs to the header in HTML, the JS updates them automatically without needing any modifications to the core JS engine. This provides maximum compatibility and eliminates regression risks.

### 2. Compact Top-Bar Component Styling
- **Rationale**: In `style.css`, maquetate `.header-user-stats-bar` with flex row layout, a soft green background blend (`rgba(0, 106, 78, 0.03)`), a subtle matching border, and elegant pill borders. Reduce font and padding sizes compared to the old cards to ensure they look compact, sleek, and high-end in the header.

### 3. Responsive Wrapping on Mobile Screens (<= 992px)
- **Rationale**: On mobile/tablet, space is constrained. Set `.header-container` to `flex-wrap: wrap;` and let `.header-user-stats-bar` stretch to `width: 100%` and center its items. This places the stats beautifully centered in a dedicated second row below the main logo and menu toggler, keeping them 100% readable.

## Risks / Trade-offs

*None*
